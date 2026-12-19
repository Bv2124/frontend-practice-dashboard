# Infinite scroll with IntersectionObserver

**Infinite scroll loads more content when the user nears the end of the list.** `IntersectionObserver` tells you when an element enters the viewport (or a scroll container) without any scroll event handling.

## Analogy
A security guard at a doorway: instead of you checking the clock every second (scroll listener), the guard taps your shoulder the moment someone walks in (observer callback).

## Key points
- A **sentinel**: an empty element after the last item. When it intersects the root, we need more data.
- Create the observer in an effect, `observe` the sentinel, and `disconnect()` in the cleanup. Pass `root: listRef.current` when the list scrolls inside its own container (default `null` means the browser viewport).
- The observer callback must be guarded: `isIntersecting && hasMore && !loading && !error`. Put those in the dependency array so the observer is rebuilt. A fresh observer reports the current state immediately, which also loads another page when the first page is too short to fill the container.
- Data: `page` in state, an effect fetches that page and **appends** with `[...prev, ...items]`, storing `hasMore`. An `ignore` flag in the cleanup avoids stale writes, and also makes StrictMode (effects run twice in development) safe.
- **Errors**: stop observing while in error and offer Retry, or the observer would hammer a failing server.
- Performance: thousands of DOM nodes get slow. The next step is **virtualisation** (render only visible rows), for example `react-window`.
- Accessibility: infinite scroll is hard for keyboard users and the footer is unreachable, so many products offer a "Load more" button instead.

## What to say in the interview
"I put a sentinel after the list and observe it with IntersectionObserver, created in an effect and disconnected in the cleanup. When it intersects, and I am not already loading and there is more data, I bump the page. A fetch effect appends the page and stores hasMore. I stop observing on error and show Retry. For very long lists I would virtualise, and offer a Load more button for accessibility."

## Common mistakes
- A `scroll` listener doing layout reads on every event (jank).
- Forgetting `disconnect()`, leaking observers and firing twice.
- No `loading` guard, so the same page is requested repeatedly.
- Replacing the list instead of appending, or appending duplicates under StrictMode (the ignore flag prevents it).
- Not stopping at the end (`hasMore`), or looping forever on errors.
- Reading `sentinelRef.current` during render instead of in the effect.

## Common follow-up questions
- How do you virtualise the list?
- How do you prefetch before the user reaches the end (`rootMargin`)?
- Infinite scroll versus pagination versus a Load more button?
- How do you restore scroll position when the user comes back?
