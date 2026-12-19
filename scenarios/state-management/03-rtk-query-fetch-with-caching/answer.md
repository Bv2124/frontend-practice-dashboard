# RTK Query fetch with caching

**RTK Query is the data fetching and caching layer of Redux Toolkit.** You describe endpoints once and it generates hooks, caches results by endpoint and arguments, deduplicates requests and refetches on invalidation.

## Analogy
It is a **library with a smart librarian**. You ask for "post 3". If the book is on the shelf (cache) you get it at once. If a colleague returns an updated copy (a mutation invalidates the tag), the librarian replaces the old one the next time you ask. If nobody asks for a while, the book goes back to the warehouse (`keepUnusedDataFor`).

## Key points
- `createApi({ baseQuery, endpoints })` returns reducer, middleware and auto generated hooks.
- **Cache key** = endpoint name + serialised argument. `getPost(1)` and `getPost(2)` are separate cache entries.
- **Deduplication**: ten components calling `useGetPostsQuery()` cause ONE request.
- **Reference counting**: the entry is kept while at least one component subscribes. After the last one unmounts it lives `keepUnusedDataFor` seconds (default 60), then it is removed.
- **Tags**: queries `providesTags`, mutations `invalidatesTags`. A matching invalidation refetches the active queries automatically.
- `isLoading` = first load with no data. `isFetching` = any request in flight (including background refetch). `isError` and `error` for failures.
- Mutations return `[trigger, result]`. Use `trigger(args).unwrap()` to get a promise that throws on error.
- The store needs both `api.reducer` (under `api.reducerPath`) and `api.middleware`.
- `fakeBaseQuery` with `queryFn` is perfect for demos and tests. In a real app use `fetchBaseQuery({ baseUrl })`.

## What to say in the interview
"For server state I do not put fetched data in my own slices. RTK Query handles the cache, loading and error flags and deduplication for me. I declare endpoints and tags: the list provides a LIST tag and the create mutation invalidates it, so the list refetches automatically and I never manually reload. That keeps components declarative and the code small."

## Common mistakes
- Forgetting `api.middleware`: caching lifetimes and invalidation silently stop working.
- Using `isLoading` to show a spinner on refetch (use `isFetching` for that).
- Copying query data into `useState`. Read it from the hook so it stays in sync.
- Tags that do not match (`"Posts"` vs `"Post"`), so nothing is invalidated.
- Passing a new object as the query argument every render. Arguments are serialised, so plain objects are fine, but class instances are not.

## Common follow-up questions
- How do you do optimistic updates and roll them back?
- What does `refetchOnMountOrArgChange` do?
- How do you poll (`pollingInterval`) or refetch on focus (`setupListeners`)?
- RTK Query vs TanStack Query?
