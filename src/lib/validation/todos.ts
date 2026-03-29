import z from "zod";

export const todoSchema = z.object({
  title: z.string("todo title is required").min(3, "todo title min 3 chars"),
});

export type TodoSchemaType = z.infer<typeof todoSchema>;
