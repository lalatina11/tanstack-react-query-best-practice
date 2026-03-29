import { pgTable, varchar } from "drizzle-orm/pg-core";
import { id, timeStamps } from "@/lib/schema-helper";

export const todos = pgTable("todos", {
  id,
  title: varchar({ length: 255 }).notNull(),
  ...timeStamps,
});
