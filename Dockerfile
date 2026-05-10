# ── Stage 1: Build React client ───────────────────────────────
FROM node:20-alpine AS client-builder
WORKDIR /build
COPY client/package.json ./
RUN npm install
COPY client/ ./
RUN npm run build

# ── Stage 2: Compile Fastify server (TypeScript → JS) ─────────
FROM node:20-alpine AS server-builder
WORKDIR /build
COPY package.json ./
RUN npm install
COPY src/       ./src/
COPY tsconfig.json ./
RUN npm run build

# ── Stage 3: Runtime image ────────────────────────────────────
FROM node:20-alpine

# System dependencies: MariaDB, nginx
RUN apk add --no-cache mariadb mariadb-client nginx \
 && mkdir -p /run/mysqld /var/lib/mysql \
 && chown -R mysql:mysql /run/mysqld /var/lib/mysql

WORKDIR /app

# Production node_modules
COPY package.json ./
RUN npm install --omit=dev

# Compiled server
COPY --from=server-builder /build/dist ./dist

# React static files (nginx serves these)
COPY --from=client-builder /build/dist ./client/dist

# Drizzle migration SQL + meta (not compiled by tsc)
COPY src/infrastructure/database/migrations ./src/infrastructure/database/migrations

# nginx site config (replaces Alpine default)
COPY nginx.conf /etc/nginx/http.d/default.conf

# Startup script
COPY docker-entrypoint.sh ./
RUN chmod +x docker-entrypoint.sh

# Environment defaults (override at runtime via -e or docker-compose)
ENV DB_HOST=127.0.0.1 \
    DATABASE=toolsapp \
    DB_USER=root \
    DB_PASSWORD=rootpassword \
    API_HOST=0.0.0.0 \
    API_PORT=3000 \
    NODE_ENV=production \
    HASH_SALT=change_this_salt_in_production

EXPOSE 80

ENTRYPOINT ["./docker-entrypoint.sh"]
