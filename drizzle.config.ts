import { defineConfig } from "drizzle-kit"
import "dotenv/config"

export default defineConfig({
    dialect: "postgresql",
    schema: "./src/infrastructure/database/schema.ts",
    out: "./src/infrastructure/database/migrations",
    dbCredentials: {
        url: process.env.DATABASE_URL as string,
    },
    migrations: {
        prefix: 'timestamp'
    },
    verbose: true,
    strict: true
})
