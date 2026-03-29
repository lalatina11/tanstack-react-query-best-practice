import { defineConfig } from "drizzle-kit";
import ENV from "@/lib/env";
export default defineConfig({
  out: "./src/db/migrations",
  schema: "./src/db/schema/*.ts",
  dbCredentials: { url: ENV.DATABASE_URL },
  dialect: "postgresql",
  strict: true,
  verbose: true,
});
