import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import ENV from "@/lib/env";
import * as indexSchema from "./schema";

const pool = new Pool({
  connectionString: ENV.DATABASE_URL,
});
const db = drizzle({ client: pool, schema: { ...indexSchema } });

export default db;
