# Infinite scroll with IntersectionObserver

`fakeApi.js` exposes `fetchPosts(page)` (600 ms delay, 45 posts, 10 per page). Build a feed that automatically loads the next page when the user scrolls to the bottom. **No scroll event listeners**: use `IntersectionObserver`.

## The API
| Call | Resolves with |
|---|---|
| `fetchPosts(1)` | `{ items: Post[], hasMore: boolean, total: number }` |

`apiConfig.mode` is `"ok"` or `"error"` (the **Simulate** dropdown is already in the app).

## Requirements
1. The feed is a scroll container (fixed height). Load page 1 on mount.
2. Place a sentinel element after the last post. When it becomes visible, load the next page and **append** the posts.
3. Never fire two requests for the same page (no duplicates, no skipped pages), even if the user scrolls fast.
4. Show `Loading more...` at the bottom while fetching and `You have reached the end` when `hasMore` is false (and stop observing).
5. If a request fails show the error with a **Retry** button. Do not keep retrying automatically.
6. Disconnect the observer when the component unmounts or the dependencies change.
7. Show `Loaded N of 45` above the feed.

## Acceptance checklist
- [ ] 10 posts appear first; scrolling to the bottom adds 10 more, again and again
- [ ] The post numbers are continuous (1, 2, 3 ...), with no duplicates
- [ ] `Loading more...` shows during each fetch
- [ ] After 45 posts `You have reached the end` appears and nothing more loads
- [ ] Simulate **Error**, scroll to the bottom: an error with **Retry** shows and does not loop
- [ ] Switch back to **OK** and Retry: loading continues from the failed page
