/**
 * WHAT:  Query and mutation hooks built on TanStack Query v5 for a todo list.
 * WHY:   Interviewers want to see that you treat server data as a cache (not as useState),
 *        and that you know query keys, staleness and invalidation after a mutation.
 * HOW:
 *   1. A key factory builds consistent cache keys, with the filter inside the key.
 *   2. useQuery fetches and caches per key, and shows stale data while it revalidates.
 *   3. useMutation sends changes. In onSuccess we invalidate the "todos" family of keys.
 *   4. Invalidated queries that are on screen refetch by themselves. Others refetch when next used.
 * EDGE CASES: server error on add (error state), switching filters quickly (no empty flash),
 *             toggling a todo while another filter is cached (it is invalidated too).
 */
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addTodo, fetchTodos, toggleTodo } from "./fakeApi";

// STEP 1: a key factory. Keys are hierarchical arrays.
// Analogy: a folder path. Invalidating ["todos"] refreshes everything under that folder.
export const todoKeys = {
  all: ["todos"],
  list: (filter) => ["todos", "list", filter],
};

// STEP 2: the query hook.
export function useTodos(filter) {
  return useQuery({
    // INTERVIEW TIP: the key must contain every value the queryFn uses (here: filter).
    // COMMON MISTAKE: a key of ["todos"] with a changing filter shows the same data for all filters.
    queryKey: todoKeys.list(filter),
    queryFn: () => fetchTodos(filter),
    // Fresh for 30 s: going back to a cached filter does not refetch.
    staleTime: 30_000,
    // While the new key loads, keep showing the previous data (no flash of an empty list).
    placeholderData: keepPreviousData,
  });
}

// STEP 3: the mutation hooks.
export function useAddTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (title) => addTodo(title),
    // STEP 4: invalidate. Every query whose key starts with ["todos"] is marked stale, and the
    // ones currently on screen refetch. We never call refetch() by hand.
    // COMMON MISTAKE: forgetting this line leaves the UI showing old data after a successful save.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: todoKeys.all }),
  });
}

export function useToggleTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => toggleTodo(id),
    // Toggling changes which list a todo belongs to, so ALL lists must be refreshed.
    // INTERVIEW TIP: for instant feedback, add onMutate (optimistic update) and onError (rollback).
    onSuccess: () => queryClient.invalidateQueries({ queryKey: todoKeys.all }),
  });
}
