import { type NextRequest, NextResponse } from "next/server";
import db from "@/db";
import tables from "@/db/tables";
import { todoSchema } from "@/lib/validation/todos";

export const GET = async (req: NextRequest) => {
  try {
    const searchParams = req.nextUrl.searchParams;
    const q = searchParams.get("q");

    const todos = await db.query.todos.findMany({
      orderBy: (todoTable, { desc }) => desc(todoTable.createdAt),
      where: (todoTable, { ilike }) =>
        q ? ilike(todoTable.title, `%${q}%`) : undefined,
    });

    return NextResponse.json({
      success: true,
      message: "Success to get all todos",
      data: todos,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      success: false,
      message: "Failed to get all todos",
    });
  }
};
export const POST = async (req: NextRequest) => {
  try {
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

    const [todo] = await db
      .insert(tables.todos)
      .values({ ...validations.data })
      .returning();

    return NextResponse.json({
      success: true,
      message: "Success to create a todo",
      data: todo,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json({
      success: false,
      message: "Failed to create a todo",
    });
  }
};
