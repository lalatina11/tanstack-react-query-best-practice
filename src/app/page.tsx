import { ModeToggle } from "@/components/mode-toggle";
import TodoList from "./_components/todo-list";

const Page = () => {
  return (
    <div>
      <h1>Hello world</h1>
      <ModeToggle />
      <TodoList />
    </div>
  );
};

export default Page;
