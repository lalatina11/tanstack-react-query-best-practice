import { eq } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";
import db from "@/db";
import tables from "@/db/tables";
import { todoSchema } from "@/lib/validation/todos";

export const GET = async (
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    const { id } = await params;
    if (!id) {
      return NextResponse.json({ success: false, message: "Invalid todo ID!" });
    }
    const todo = await db.query.todos.findFirst({
      where: (todoTable, { eq }) => eq(todoTable.id, id),
    });
    if (!todo) {
      return NextResponse.json({
        success: false,
        message: `Failed to get todo with ID ${id}!`,
      });
    }
    return NextResponse.json({
      success: true,
      message: `Success to get todo with ID ${id}!`,
      data: todo,
    });
  } catch {
    return NextResponse.json({
      success: false,
      message: "Failed to get todo!",
    });
  }
};

export const PATCH = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    const { id } = await params;
    if (!id) {
      return NextResponse.json({ success: false, message: "Invalid todo ID!" });
    }
    const todo = await db.query.todos.findFirst({
      where: (todoTable, { eq }) => eq(todoTable.id, id),
      columns: { id: true },
    });
    if (!todo) {
      return NextResponse.json({
        success: false,
        message: `Failed to update todo with ID ${id}!`,
      });
    }

    const body = await req.json();

    if (!body) {
      return NextResponse.json({
        success: false,
        message: "Need JSON body!",
      });
    }
    const validations = todoSchema.safeParse(body);

    if (!validations.success) {
      return NextResponse.json({
        success: false,
        message: validations.error.message,
      });
    }
    const updatedTodo = await db
      .update(tables.todos)
      .set({ ...validations.data })
      .where(eq(tables.todos.id, id))
      .returning();

    return NextResponse.json({
      success: true,
      message: `Success to update todo with ID ${id}!`,
      data: updatedTodo,
    });
  } catch {
    return NextResponse.json({
      success: false,
      message: "Failed to update todo!",
    });
  }
};

export const DELETE = async (
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    const { id } = await params;
    if (!id) {
      return NextResponse.json({ success: false, message: "Invalid todo ID!" });
    }
    const todo = await db.query.todos.findFirst({
      where: (todoTable, { eq }) => eq(todoTable.id, id),
      columns: { id: true },
    });
    if (!todo) {
      return NextResponse.json({
        success: false,
        message: `Failed to delete todo with ID ${id}!`,
      });
    }

    await db.delete(tables.todos).where(eq(tables.todos.id, id));

    return NextResponse.json({
      success: true,
      message: `Success to delete todo with ID ${id}!`,
    });
  } catch {
    return NextResponse.json({
      success: false,
      message: "Failed to delete todo!",
    });
  }
};
