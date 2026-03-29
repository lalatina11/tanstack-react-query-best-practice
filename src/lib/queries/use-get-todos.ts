import { queryOptions, useQuery } from "@tanstack/react-query";
import type { ApiResponse, Todo } from "@/types";
import { apiRequest } from "../api-request";
import type { QueryConfig } from "../react-query";

export const getTodosQuery = (q: string = "") => ["todos", q];

const getTodos = async (q: string = "") => {
  const { data } = await apiRequest.get<ApiResponse<Array<Todo>>>(
    `/api/todos${q ? `?q=${q}` : ""}`,
  );
  const result = data;
  if (!result.success) {
    throw new Error(result.success || "Unexpexted error!");
  }
  return result.data || [];
};

export const getTodosQueryOptions = (q: string = "") =>
  queryOptions({
    queryKey: getTodosQuery(q),
    queryFn: async () => getTodos(q),
  });

export const useGetTodos = (
  q: string = "",
  config: QueryConfig<typeof getTodosQueryOptions> = {},
) =>
  useQuery({
    ...getTodosQueryOptions(q),
    ...config,
  });
