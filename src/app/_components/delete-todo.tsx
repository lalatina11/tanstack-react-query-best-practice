import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useDeleteTodos } from "@/lib/queries/use-delete-todo";

interface Props {
  todoId: string;
}

const DeleteTodo = (props: Props) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const { mutate } = useDeleteTodos();

  function handleDeleteTodo() {
    setIsDeleting(true);
    mutate(props.todoId);
    setIsDeleting(false);
  }

  return (
    <Button
      onClick={handleDeleteTodo}
      disabled={isDeleting}
      variant={"destructive"}
    >
      Delete
    </Button>
  );
};

export default DeleteTodo;
