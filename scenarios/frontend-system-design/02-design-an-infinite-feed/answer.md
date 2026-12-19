# Design an infinite feed

**An infinite feed is cursor-paginated data loaded by an IntersectionObserver sentinel, rendered through a virtualised list so the DOM stays small.** The hard parts are stable pagination while content changes, variable item heights, scroll restoration and bounded memory.

## Analogy
A **conveyor belt at a sushi bar**. New plates keep arriving at one end (cursor pagination), you only handle the plates in front of you (virtualisation), and the chef never reshuffles plates already on the belt (stable cursors, no layout jumps).

## Clarifying questions
- Is the feed ranked (algorithmic) or chronological? Ranked feeds cannot use "after id" blindly, so the cursor is opaque.
- Can items be deleted or reordered while scrolling? Assume yes.
- Media types and sizes? Assume images with known aspect ratio and short videos.

## API: cursor over offset

```
GET /api/feed?limit=20&cursor=eyJ0IjoxNzAwMDAwMDAwLCJpZCI6OTh9
200 OK
{
  "items": [ { "id": "98", "author": {...}, "text": "...", "media": { "url": "...", "w": 1080, "h": 1350 }, "likes": 12, "likedByMe": false } ],
  "nextCursor": "eyJ0IjoxNzAwMDAwMDAxLCJpZCI6NzB9",
  "hasMore": true
}
```

| | Offset (`?page=3`) | Cursor (opaque token) |
|---|---|---|
| New posts arrive | Items shift, duplicates or skips | Stable position |
| Deep pages | Database `OFFSET` gets slow | Index seek, constant cost |
| Jump to page N | Easy | Not possible |
| Verdict | Fine for admin tables | Use for feeds |

Also dedupe on the client by `id`, because ranked feeds can still repeat an item.

## Architecture

```mermaid
flowchart TD
  S[Sentinel enters viewport] --> Q{Already fetching or no more?}
  Q -->|Yes| X[Ignore]
  Q -->|No| P[fetchNextPage with cursor]
  P --> C[Query cache pages array]
  C --> V[Virtualised list]
  V --> I[Post items in DOM window]
  I -->|like| O[Optimistic update]
  O --> API[POST like]
  API -->|fail| RB[Rollback and toast]
```

**Component tree**

```
<FeedPage>
  <NewPostsPill />            appears when poll finds newer items
  <VirtualList>               windowing, measures item heights
    <PostCard />              memoised, receives a stable post object
      <PostMedia />           reserved aspect-ratio box, lazy image or video
      <LikeButton />          optimistic mutation
  <FeedFooter />              skeleton, retry or "You are all caught up"
  <Sentinel />                IntersectionObserver target (or virtual list's end callback)
```

## State

| State | Where | Why |
|---|---|---|
| Pages of posts, cursors | Server cache (TanStack Query `useInfiniteQuery`) | Dedupes, retries, background refresh |
| Like state | Mutation with optimistic update on the cache | Instant feedback, rollback |
| Scroll offset, measured heights | Virtual list ref and `sessionStorage` | Needed for restore |
| Pill count of new items | Local component state | Only UI |

```js
const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
  queryKey: ["feed"],
  queryFn: ({ pageParam }) => fetch(`/api/feed?limit=20&cursor=${pageParam ?? ""}`).then((r) => r.json()),
  initialPageParam: null,
  getNextPageParam: (last) => (last.hasMore ? last.nextCursor : undefined),
  maxPages: 10, // bound memory: old pages are dropped and refetched on demand
});
```

## Loading trigger

Use an **IntersectionObserver** on a sentinel placed about 3 items (or `rootMargin: "800px"`) before the end, so the next page is ready before the user arrives. No scroll listeners (they fire constantly and force layout reads).

```js
useEffect(() => {
  const el = sentinelRef.current;
  const io = new IntersectionObserver(
    ([entry]) => { if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) fetchNextPage(); },
    { rootMargin: "800px 0px" }
  );
  io.observe(el);
  return () => io.disconnect();
}, [hasNextPage, isFetchingNextPage, fetchNextPage]);
```

The `isFetchingNextPage` guard prevents duplicate requests.

## Virtualisation

Rendering 2000 cards (each with images) would mean tens of thousands of DOM nodes. Window the list: render only items near the viewport plus an overscan, and use spacer elements for the rest.

- Use **TanStack Virtual** or react-virtuoso; both support **variable heights** through measurement (`ResizeObserver`) with an estimated height first.
- **Reserve space** for media using `aspect-ratio` from `w` and `h` in the API, so heights are known before images load. This prevents CLS and keeps scroll position stable.
- When items above the viewport change height, adjust `scrollTop` by the delta (scroll anchoring) so content does not jump.
- Alternatives: `content-visibility: auto` with `contain-intrinsic-size` is a cheap middle option for medium lists (browser skips rendering offscreen items, DOM stays).

## New posts without layout jumps

Poll (every 30 to 60 s, or push via SSE or WebSocket) for items newer than the top cursor. Do not prepend. Show a "5 new posts" pill; on click, prepend the items and scroll to top. If the user is already at the top, prepend silently.

## Optimistic likes

```js
const like = useMutation({
  mutationFn: (id) => fetch(`/api/posts/${id}/like`, { method: "POST" }),
  onMutate: async (id) => {
    await queryClient.cancelQueries({ queryKey: ["feed"] });
    const prev = queryClient.getQueryData(["feed"]);
    queryClient.setQueryData(["feed"], (d) => patchLike(d, id, +1));
    return { prev };
  },
  onError: (_e, _id, ctx) => queryClient.setQueryData(["feed"], ctx.prev),
});
```

Make the endpoint idempotent (`PUT /posts/:id/like` with the desired state) so retries are safe.

## Scroll restoration

- Keep the feed **mounted in the cache**, not refetched: with a client router, the query cache returns the pages instantly on Back.
- Save `{ anchorPostId, offsetWithinItem }` (not raw pixels, because heights can change) in `sessionStorage` or router state before navigating, then scroll the virtual list to that item on mount.
- With a modal or parallel route for the post detail, the feed never unmounts, which is the simplest solution.

## Media performance
- `loading="lazy"` plus `decoding="async"`, responsive `srcset` and modern formats (AVIF, WebP), low-quality blur placeholder.
- Video: autoplay muted only when more than 60 percent visible (IntersectionObserver with thresholds), pause when out of view, only one playing at a time, `preload="none"`.
- Respect `prefers-reduced-motion` and data saver (`navigator.connection.saveData`).

## Accessibility
- Use `role="feed"` with `role="article"` items, `aria-posinset` and `aria-setsize` (use `-1` when the total is unknown), and `aria-busy` while loading.
- Keyboard: focusable cards, `PageUp` and `PageDown` move through articles, a visible "Skip to end of feed" link.
- Announce new content politely and offer a "Load more" button as an alternative to auto loading (also a good fallback for people who cannot trigger the observer, and it keeps the footer reachable).

## Failure modes
- Page request fails: keep existing items, show a retry row at the bottom, exponential backoff for automatic retries.
- Deleted post: the detail returns 404, remove it from the cache and show a toast.
- Offline: render cached pages, disable like with a clear message or queue the mutation.

## Trade-offs

| Decision | Pros | Cons |
|---|---|---|
| Infinite scroll vs "Load more" button | Frictionless | Footer unreachable, harder a11y, hard to resume |
| Virtualisation | Constant DOM size, smooth | Complexity, find in page (Ctrl+F) cannot see unmounted items |
| `maxPages` window | Bounded memory | Refetch when scrolling back up |
| Polling vs WebSocket for new posts | Simple, cache friendly | Latency, more requests |

## Key points
- Cursor pagination, opaque cursor, dedupe by id.
- IntersectionObserver sentinel with a rootMargin, guard against duplicate fetches.
- Virtualise with measured or reserved heights; use `aspect-ratio` to stop layout shift.
- Optimistic mutations with rollback; idempotent endpoints.
- Restore scroll by anchor item, not pixel offset.
- Do not push new content under the user: use a pill.

## What to say in the interview
"I would use cursor pagination with an opaque cursor because the feed changes while users read. On the client a `useInfiniteQuery` owns the pages, an IntersectionObserver sentinel with a large root margin triggers the next fetch, and a virtualised list keeps the DOM small, with media boxes sized from the API's width and height to avoid layout shift. Likes are optimistic with rollback, new posts appear behind a pill so nothing jumps, and I restore scroll position from an anchor post id. For accessibility I use the feed role with `aria-posinset` and offer a Load more fallback. The trade-off is that virtualisation costs us browser find-in-page, which I accept for performance."

## Common mistakes
- Offset pagination on a feed that changes (duplicates and skipped posts).
- A scroll event listener that fetches on every event.
- Rendering every post in the DOM forever.
- Images without reserved dimensions (layout shift, broken scroll restore).
- Prepending new posts directly, so content jumps under the finger.
- Restoring by pixel offset while heights are still changing.
- Optimistic UI with no rollback path.

## Common follow-up questions
- How would you restore scroll when returning from a detail page?
- How would you design the "new posts" pill and what happens if the user is mid-list?
- How would you handle video autoplay across many items?
- How would you keep keyboard and screen reader users oriented in an endless list?
- How would you measure the feed in production (INP, CLS, scroll jank, dropped frames)?
