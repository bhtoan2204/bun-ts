import type { DatabaseConfig } from "@/config";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

export type AppDatabase = NodePgDatabase<typeof schema>;

export function createDbConnection(dbConfig: DatabaseConfig): AppDatabase {
  const pool = new Pool({
    connectionString: dbConfig.connectionString,
    max: 20,
    idleTimeoutMillis: 30000,
  });

  pool.on("error", (err: Error) => {
    console.error("Unexpected DB error on idle client", err);
    process.exit(-1);
  });

  return drizzle(pool, { schema });
}
