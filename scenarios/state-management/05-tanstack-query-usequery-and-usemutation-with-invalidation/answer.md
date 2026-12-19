# TanStack Query: useQuery and useMutation with invalidation

**TanStack Query manages server state: it fetches, caches, deduplicates and refreshes remote data for you.** A query reads data, a mutation changes it, and **invalidation** tells the cache which data is now out of date.

## Analogy
A query is a **newspaper subscription**. You read yesterday's paper (cached, "stale") instantly, and a fresh edition is fetched in the background. A mutation is **phoning the editor with a correction**. Invalidation is the editor saying "the old edition is wrong, deliver a new one".

## Key points
- `useQuery({ queryKey, queryFn })`. The **key** identifies the cache entry. Anything the `queryFn` depends on belongs in the key.
- States in v5: `status` is `pending | error | success`. `fetchStatus` is `fetching | paused | idle`. `isPending` (no data yet), `isFetching` (a request is running), `isLoading` (= both).
- `staleTime`: how long data counts as fresh (no refetch on mount). Default `0`. `gcTime`: how long an unused entry stays in memory. Default 5 minutes.
- Stale data is shown immediately and refetched in the background (stale while revalidate). It also refetches on window focus and reconnect.
- `useMutation({ mutationFn, onSuccess })` returns `mutate` / `mutateAsync`, `isPending`, `error`.
- `queryClient.invalidateQueries({ queryKey })` marks matching keys stale and refetches the active ones. Keys match by **prefix**, so `["todos"]` hits every list.
- A **key factory** avoids typo bugs and makes invalidation explicit.
- `placeholderData: keepPreviousData` avoids a flash of empty UI when the key changes.
- Create ONE `QueryClient` outside render (or with `useState`) and provide it with `QueryClientProvider`.

## What to say in the interview
"Server data is a cache of something I do not own, so I use TanStack Query rather than useState plus useEffect. Each query has a key that includes its parameters, which gives me per-filter caching and deduplication. After a mutation succeeds I invalidate the related keys and the UI refetches itself, so I never keep two copies of the truth. For snappier UX I can make a mutation optimistic with onMutate and roll back in onError."

## Common mistakes
- Leaving a variable out of the key (`["todos"]` while fetching by filter): every filter shows the same data.
- Copying query data into `useState` or Redux. It goes stale and defeats the cache.
- Creating `new QueryClient()` inside the component body without memoising, which throws the cache away on every render.
- Expecting `isLoading` to be true on a refetch. Use `isFetching`.
- Forgetting to invalidate after a mutation, so the UI shows old data.

## Common follow-up questions
- How do you implement an optimistic update?
- What is the difference between `invalidateQueries` and `setQueryData`?
- How does prefetching or `useSuspenseQuery` fit in?
- When is TanStack Query not the right tool?
