# Server state vs client state

**Server state is a cached copy of data that lives on a server and that you do not own. Client state is data that only exists in the browser and that you fully control.** They have different problems, so they need different tools.

## Analogy
Server state is a **photo of a whiteboard in another office**. It is useful, but it can be out of date the moment you take it, someone else can change the real board, and you must decide when to take a new photo. Client state is **your own notepad**: nobody else touches it, so it is always correct.

## Key points
| | Server state | Client state |
|---|---|---|
| Who owns it | The server (remote, shared) | The browser (local) |
| Can it be stale? | Yes, always | No |
| Access | Asynchronous (loading, error) | Synchronous |
| Examples | products, user profile, orders, feed | modal open, sidebar collapsed, theme, wizard step |
| Hard problems | caching, deduplication, refetching, invalidation, retries, pagination, optimistic updates | where to put it, how to share it, re-renders |
| Typical tools | TanStack Query, RTK Query, SWR | `useState`, `useReducer`, Context, Zustand, Redux |

- Two more kinds are worth naming: **URL state** (filters, page, tab: `useSearchParams`) and **form state** (drafts and validation: react-hook-form).
- Server state problems you get for free from a query library: **caching**, **request deduplication**, **background refetch** (focus, reconnect, interval), **retry with backoff**, **loading and error flags**, **invalidation after mutations**, **optimistic updates**, **cancellation** of outdated requests.
- Hand rolling this with `useEffect` + `useState` brings back race conditions, missing cleanup, duplicate requests and stale screens.
- **Do not copy server data into client state.** `useEffect(() => setLocal(data), [data])` creates two sources of truth. Read from the query and keep only the user's edits (a draft) locally.
- After you remove server state from Redux or Context, **what is left is usually small**: a few UI flags. Often `useState` and one Context are enough.

```jsx
// Before: server state handled by hand.
const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
useEffect(() => {
  let ignore = false; // race condition guard, easy to forget
  fetch(`/api/products?category=${category}`)
    .then((r) => r.json())
    .then((d) => !ignore && setProducts(d))
    .catch((e) => !ignore && setError(e))
    .finally(() => !ignore && setLoading(false));
  return () => { ignore = true; };
}, [category]);

// After: a query library owns it.
const { data: products, isPending, error } = useQuery({
  queryKey: ["products", category],
  queryFn: () => fetchProducts(category),
});
```

```mermaid
flowchart TD
  A[A piece of data] --> B{Does a server own it?}
  B -- yes --> C[Server state: TanStack Query or RTK Query]
  B -- no --> D{Should it survive refresh or be shareable?}
  D -- yes --> E[URL state: search params]
  D -- no --> F{Is it a form draft?}
  F -- yes --> G[Form state: react-hook-form]
  F -- no --> H[Client state: useState, Context or Zustand]
```

### The quiz from the question
| Data | Answer |
|---|---|
| Products from `/api/products` | **Server state** (query) |
| Sidebar collapsed | **Client state** (`useState`, maybe persisted) |
| Selected category filter | **URL state** (so it is shareable and survives refresh) |
| Half typed signup form | **Form state** (react-hook-form), kept locally until submit |
| Logged in user's profile | **Server state** (query, long `staleTime`). Only the auth token or session is client state |
| Dark mode preference | **Client state** (Context or Zustand, persisted in localStorage) |
| Current page of a table | **URL state** (and it is part of the query key) |

## What to say in the interview
"I separate server state from client state. Server state is a cache of data I do not own: it can be stale, it is async, and it needs deduplication, refetching and invalidation. I give that to TanStack Query or RTK Query rather than writing useEffect and useState by hand. What remains is client state, which is usually small, so I start with useState and lift it up or use Context, and only add Zustand or Redux when sharing gets painful. Filters and pagination go in the URL, and form drafts in react-hook-form."

## Common mistakes
- Storing API responses in Redux or Context and writing your own loading, error and refetch logic.
- Copying query data into `useState` and then wondering why it is stale.
- Putting everything in one global store "just in case".
- Forgetting that the logged in user and feature flags are also server state.
- Using client state for things that should survive a refresh or be shared as a link.

## Common follow-up questions
- How do you do an optimistic update and roll it back?
- How would you structure query keys for a paginated, filtered list?
- Where does the auth token live, and why is it not in the query cache?
- How does this change with server components in Next.js?
