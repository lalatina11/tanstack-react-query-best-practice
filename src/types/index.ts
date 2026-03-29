import type tables from "@/db/tables";

export type Todo = typeof tables.todos.$inferSelect;

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data?: T;
};
