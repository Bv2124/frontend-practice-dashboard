# Server-side pagination

**With server side pagination the browser asks for one page at a time and the server returns the slice plus the total.** The UI state is the page number; the data comes from the network.

## Analogy
A library desk: you do not carry the whole archive home. You ask the librarian for "shelf 3", and she also tells you how many shelves exist.

## Key points
- State: `page` and the last response `data` (`items`, `total`, `totalPages`) plus `loading` and `error`.
- An effect depends on `page`, fetches, and stores the response. `totalPages` comes **from the server**, since the client never holds the full list.
- **Race**: fast clicks create overlapping requests. The cleanup's `ignore = true` makes only the newest effect run apply its result. (AbortController is the stronger version, cancelling the request itself.)
- **Keep previous data** while loading the next page: do not set `data` to `null`. The UI does not flash empty, and Prev/Next layout does not jump.
- Disable controls when they cannot work: no data yet, first page, last page, and optionally while loading.
- Offset pagination (`page`, `pageSize`) is simple but can skip or repeat rows if data changes between requests; cursor pagination (`after=<id>`) is stable and scales better.
- StrictMode runs the effect twice in development, so you may see two requests for page 1. The cleanup makes that harmless.

## What to say in the interview
"The page number is state and the response is data from an effect that depends on the page. I use an ignore flag so out of order responses cannot overwrite a newer page, and I keep the previous rows while the next page loads to avoid flicker. Total pages comes from the server. For production I would use React Query with keepPreviousData and prefetch the next page, and consider cursor pagination for large or changing data."

## Common mistakes
- Fetching **everything** and slicing on the client (that is client side pagination).
- Resetting `data` to `[]` on each request, causing a flash of an empty list.
- Computing `totalPages` on the client from a guess.
- Not handling fast clicks (race condition) or errors.
- Letting the user click Next past the last page.

## Common follow-up questions
- Offset versus cursor pagination?
- How do you prefetch the next page?
- How would you keep the page in the URL?
- How would React Query simplify this?
