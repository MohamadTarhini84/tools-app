#!/bin/sh
set -e

# ── Run Drizzle migrations ────────────────────────────────────
echo "==> Running database migrations..."
node /app/dist/infrastructure/database/migrate.js

# ── Seed admin user ───────────────────────────────────────────
echo "==> Seeding admin user..."
node /app/dist/seed.js

# ── Start Fastify (serves API + React client) ─────────────────
echo "==> Starting Fastify on port ${API_PORT}..."
exec node /app/dist/index.js
