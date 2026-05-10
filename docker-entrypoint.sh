#!/bin/sh
set -e

DATADIR="/var/lib/mysql"
SOCKET="/run/mysqld/mysqld.sock"

# ── Initialize MariaDB data directory on first run ────────────
if [ ! -d "$DATADIR/mysql" ]; then
    echo "==> Initializing MariaDB data directory..."
    # Support both naming conventions across Alpine versions
    if command -v mariadb-install-db > /dev/null 2>&1; then
        mariadb-install-db --user=mysql --datadir="$DATADIR" --skip-test-db > /dev/null 2>&1
    else
        mysql_install_db --user=mysql --datadir="$DATADIR" --skip-test-db > /dev/null 2>&1
    fi
    echo "==> Initialization complete"
fi

# ── Start MariaDB daemon ───────────────────────────────────────
echo "==> Starting MariaDB..."
mysqld --user=mysql --datadir="$DATADIR" --socket="$SOCKET" \
       --pid-file=/run/mysqld/mysqld.pid --skip-name-resolve &

echo "==> Waiting for MariaDB socket..."
until mysqladmin --socket="$SOCKET" ping --silent 2>/dev/null; do
    sleep 1
done
echo "==> MariaDB is ready"

# ── Create database and configure root access ─────────────────
echo "==> Configuring database..."
mysql --socket="$SOCKET" -u root <<-SQL
    CREATE DATABASE IF NOT EXISTS \`${DATABASE}\`;
    GRANT ALL PRIVILEGES ON \`${DATABASE}\`.* TO 'root'@'127.0.0.1' IDENTIFIED BY '${DB_PASSWORD}';
    GRANT ALL PRIVILEGES ON \`${DATABASE}\`.* TO 'root'@'localhost'  IDENTIFIED BY '${DB_PASSWORD}';
    FLUSH PRIVILEGES;
SQL

# Verify TCP auth works (what Fastify uses)
echo "==> Verifying TCP connection..."
until mysql -h 127.0.0.1 -u root -p"${DB_PASSWORD}" "${DATABASE}" -e "SELECT 1" > /dev/null 2>&1; do
    sleep 1
done
echo "==> TCP connection verified"

# ── Run Drizzle migrations ────────────────────────────────────
echo "==> Running database migrations..."
node /app/dist/infrastructure/database/migrate.js

# ── Seed admin user ───────────────────────────────────────────
echo "==> Seeding admin user..."
node /app/dist/seed.js

# ── Start Fastify API server ──────────────────────────────────
echo "==> Starting API server on port 3000..."
node /app/dist/index.js &

# Brief wait for Fastify to bind before nginx starts
sleep 2

# ── Start nginx (foreground — keeps container alive) ──────────
echo "==> Starting nginx on port 80..."
exec nginx -g 'daemon off;'
