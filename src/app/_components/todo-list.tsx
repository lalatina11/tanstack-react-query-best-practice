"use client";

import { Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { useDebounce } from "use-debounce";
import { Card, CardContent } from "@/components/ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useGetTodos } from "@/lib/queries/use-get-todos";
import DeleteTodo from "./delete-todo";
import NewTodo from "./new-todo";

const TodoList = () => {
  const [search, setSearch] = useState("");
  const [q] = useDebounce(search, 1000);
  const { data: todos, isLoading, error } = useGetTodos(q);

  return (
    <section className="flex flex-col gap-3 w-md mx-auto">
      <NewTodo />
      <h1 className="text-2xl font-semibold">List of Todos</h1>
      <div>
        <InputGroup>
          <InputGroupInput
            value={search}
            onChange={(e) => setSearch(e.target.value as string)}
            placeholder="Search todos..."
          />
          <InputGroupAddon>
            <HugeiconsIcon icon={Search01Icon} />
          </InputGroupAddon>
        </InputGroup>
      </div>
      {isLoading && <div>Loading...</div>}
      {error && <span className="text-red-500">{error.message}</span>}
      {todos && todos?.length < 1 ? (
        <div>no todos</div>
      ) : todos ? (
        todos.map((todo) => (
          <Card key={todo.id} className="p-2">
            <CardContent className="flex justify-between items-center">
              <span>{todo.title}</span>
              <DeleteTodo todoId={todo.id} />
            </CardContent>
          </Card>
        ))
      ) : null}
    </section>
  );
};

export default TodoList;
