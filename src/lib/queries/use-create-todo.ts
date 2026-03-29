import { mutationOptions, useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { type MutationConfig, queryClient } from "@/lib/react-query";
import type { ApiResponse, Todo } from "@/types";
import { apiRequest } from "../api-request";
import type { TodoSchemaType } from "../validation/todos";
import { getTodosQuery } from "./use-get-todos";

export const createTodo = async (body: TodoSchemaType) => {
  const { data } = await apiRequest.post<ApiResponse<Todo>>("/api/todos", body);
  if (!data.success) {
    throw new Error(data.message || "Unexpexted error!");
  }
};

export const createTodoOptions = () =>
  mutationOptions({
    mutationFn: createTodo,
  });

export const useCreateTodos = (
  config: MutationConfig<typeof createTodo> = {},
) =>
  useMutation({
    ...createTodoOptions(),
    ...config,
    onSuccess: (data, variables, onMutateResult, context) => {
      queryClient.invalidateQueries({ queryKey: getTodosQuery() });
      toast.success("New Todo has been created✅️");

      config?.onSuccess?.(data, variables, onMutateResult, context);
    },
  });
