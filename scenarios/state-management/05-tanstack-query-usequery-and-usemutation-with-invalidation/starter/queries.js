import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addTodo, fetchTodos, toggleTodo } from "./fakeApi";

// TODO: build the key factory.
//   all:  ["todos"]
//   list: (filter) => ["todos", "list", filter]
export const todoKeys = {
  all: ["todos"],
  list: (filter) => ["todos", "list"],
};

export function useTodos(filter) {
  // TODO: use todoKeys.list(filter) as the key, pass the filter to fetchTodos,
  // and add staleTime: 30_000 and placeholderData: keepPreviousData (import it from the library).
  return useQuery({
    queryKey: todoKeys.list(filter),
    queryFn: () => fetchTodos("all"),
  });
}

export function useAddTodo() {
  const queryClient = useQueryClient();
  // TODO: on success, invalidate todoKeys.all so every list refetches.
  return useMutation({
    mutationFn: (title) => addTodo(title),
  });
}

export function useToggleTodo() {
  const queryClient = useQueryClient();
  // TODO: invalidate todoKeys.all on success.
  return useMutation({
    mutationFn: (id) => toggleTodo(id),
  });
}
