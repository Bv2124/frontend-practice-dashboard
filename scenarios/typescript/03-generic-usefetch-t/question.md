# Generic useFetch<T>

Write a **generic data-fetching hook** `useFetch<T>(url)` and use it in two components.
The network is faked: `fakeApi.ts` has a `fakeFetch<T>(url)` that resolves after a short delay, or rejects for `/api/broken`. No real network is used.

## Requirements
1. `useFetch<T>(url)` returns the current state **plus** a `refetch()` function.
2. The state is a **discriminated union** with a `status` field:

| status | extra fields |
|---|---|
| `"loading"` | none |
| `"success"` | `data: T` |
| `"error"` | `error: string` |

3. The caller picks the type: `useFetch<User[]>("/api/users")` gives `data: User[]` (only in the success branch).
4. Changing `url` starts a new request. A slow old response must **not** overwrite a newer one (ignore flag in the cleanup).
5. `App.tsx` shows a users list, a posts list and a "broken" panel with an error message and a Retry button.

```ts
const users = useFetch<User[]>("/api/users");
if (users.status === "success") users.data[0].name;   // string
users.data;                                           // COMPILE error: not narrowed yet
useFetch<Post[]>("/api/posts").data[0].nme;           // COMPILE error: typo
```

> Sandpack does not show type errors. Use the Node TypeScript scenarios with "Check types" to practise compile errors.
