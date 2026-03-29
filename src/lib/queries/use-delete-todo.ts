import { mutationOptions, useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { type MutationConfig, queryClient } from "@/lib/react-query";
import type { ApiResponse, Todo } from "@/types";
import { apiRequest } from "../api-request";
import { getTodosQuery } from "./use-get-todos";

export const deleteTodo = async (id: string) => {
  const { data } = await apiRequest.delete<ApiResponse<Todo>>(
    `/api/todos/${id}`,
  );
  if (!data.success) {
    throw new Error(data.message || "Unexpexted error!");
  }
};

export const deleteTodoOptions = () =>
  mutationOptions({
    mutationFn: deleteTodo,
  });

export const useDeleteTodos = (
  config: MutationConfig<typeof deleteTodo> = {},
) =>
  useMutation({
    ...deleteTodoOptions(),
    ...config,
    onSuccess: (data, variables, onMutateResult, context) => {
      queryClient.invalidateQueries({ queryKey: getTodosQuery() });
      toast.success("Todo has been deleted✅️");
      config?.onSuccess?.(data, variables, onMutateResult, context);
    },
  });
