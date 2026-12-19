# TanStack Query: useQuery and useMutation with invalidation

Build a todo list that uses **TanStack Query (React Query v5)** for server state. The server is a fake in-memory API with delays (`fakeApi.js`). It counts "network calls", so you can see what is cached.

## Files
| File | Your job |
|---|---|
| `queries.js` | The key factory and three hooks: `useTodos(filter)`, `useAddTodo()`, `useToggleTodo()` |
| `fakeApi.js` | Given. `fetchTodos(filter)`, `addTodo(title)`, `toggleTodo(id)`, and a `useNetworkCalls()` hook |
| `App.js` | Given UI. Creates the `QueryClient` and uses your hooks |

## Requirements
1. `todoKeys`: `all` is `["todos"]`, `list(filter)` is `["todos", "list", filter]`.
2. `useTodos(filter)`: a `useQuery` keyed by the filter. Use `staleTime` of 30 seconds and keep the previous data on screen while a new filter loads.
3. `useAddTodo()` and `useToggleTodo()`: `useMutation`. On success, **invalidate** every todo list (`todoKeys.all`). No manual refetch calls.
4. Adding a todo titled `fail` makes the fake API reject. The UI shows the error from the mutation. The list stays correct.

## Expected behaviour
| Action | What you should see |
|---|---|
| Open the app | list loads (calls: `1`) |
| Click **active**, then **all** again within 30 s | "all" comes straight from cache, no new call |
| Add a todo | call for the mutation, then the list refetches by itself |
| Toggle a todo | mutation + refetch, and the **active / done** lists are fresh too |
| Add the title `fail` | red error text, list unchanged |

`isFetching` shows the small "refreshing" badge on every request, `isPending` is only true when there is no data yet.
