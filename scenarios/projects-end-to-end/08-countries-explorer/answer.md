# Movie or countries explorer with debounce search and pagination

**An explorer is a list screen driven by three pieces of state: a search text, filters, and a page.** Every change refetches, so debouncing, cancelling old requests and resetting the page are what make it correct.

## Analogy
Debounce is an elevator door: it keeps waiting while people are still stepping in, and only closes after a quiet moment. Pagination is a book: you do not carry the whole library, you open page N.

## Key points
- **Debounce hook:** `useEffect` sets a timer for `delay`; the cleanup clears it. Returns the value that has "settled". Use that value, not the raw input, in the fetch effect.
- **Fetch effect with `AbortController`:** cleanup calls `controller.abort()`; ignore `AbortError`. This fixes the out-of-order response bug.
- **Page maths:** `totalPages = max(1, ceil(total / size))`, clamp the page into `1..totalPages`, `slice((page - 1) * size, page * size)`.
- **Reset to page 1** whenever search, region or sort changes.
- **Server side** search and paging: the browser holds one page. The pure `queryCountries` function is easy to test.
- **Sort a copy** (`[...rows].sort(...)`): `sort` mutates the array in place, which would reorder the shared dataset.
- **UX:** keep old rows (dimmed) while loading, show "Showing 11 to 20 of 70", disable Previous / Next at the ends, `aria-current="page"` on the current page, `aria-live` on the result count.

## What to say in the interview
"I keep three pieces of state: the typed text, the filters and the page. The text goes through a debounce hook so I do not send a request per keystroke. The fetch effect depends on the debounced text, the filters and the page, and its cleanup aborts the previous request so a slow old response can never overwrite a newer one. Search, sort and paging run on the server in one pure function that clamps the page and slices. Any filter change resets the page to 1. I would put the state in the URL, add caching with React Query, and use cursor pagination for large data."

## Common mistakes
- Searching on every keystroke (no debounce) or forgetting the cleanup that cancels the timer.
- No `AbortController`: responses arrive out of order and the screen shows results for an old query.
- Not resetting to page 1: "page 5 of 2" and an empty table.
- Off-by-one in `slice` (`page * size` instead of `(page - 1) * size`).
- Calling `sort()` on the shared array, which mutates it.
- Not clamping `page` and `pageSize` coming from the query string.

## Common follow-up questions
- How would you store the filters in the URL? (`useSearchParams` / `router.replace`, so back, forward and sharing work.)
- Page numbers vs cursor pagination? (Cursor is stable when data changes and cheaper on big tables; page numbers allow jumping.)
- Debounce vs throttle? (Debounce waits for a pause; throttle runs at most once per interval.)
- How would you add infinite scroll? (IntersectionObserver on a sentinel, append pages, keep a "has more" flag.)
