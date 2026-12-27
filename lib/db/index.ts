import { Pool } from "pg";

/**
 * Shared Postgres pool for server components, route handlers, and server
 * actions. Uses the pooled Neon connection string for app traffic.
 */
const globalForDb = globalThis as unknown as { dbPool?: Pool };

export const pool =
  globalForDb.dbPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 10,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.dbPool = pool;
}
