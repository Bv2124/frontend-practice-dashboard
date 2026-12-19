# usePagination

**`usePagination` is the maths of paging as a hook: it keeps the current page in state and derives everything else.** Components get slice indexes, navigation helpers and a ready-made list of page buttons.

## Analogy
It is a **bookmark in a book of unknown thickness**. The only thing you remember is the page number. Everything else (how many pages exist, where this page starts, whether there is a next one) is worked out from the book's size each time you open it.

## Key points
- **State is only the page number.** `totalPages`, `startIndex`, `endIndex`, `hasNext`, `hasPrev` are derived, so they can never disagree.
- `totalPages = Math.max(1, Math.ceil(totalItems / pageSize))`. The `max(1, ...)` avoids "page 1 of 0".
- **Clamp when reading**, not only when setting: if the list shrinks (filter, page size change) the stored page may no longer exist. `Math.min(Math.max(p, 1), totalPages)` fixes it without an effect.
- `startIndex = (page - 1) * pageSize`, `endIndex = Math.min(startIndex + pageSize, totalItems)`. The component does `items.slice(startIndex, endIndex)`.
- `setPage` accepts a number and clamps it. Use the functional form for `next` and `prev` (`setPageState(p => p + 1)`) so rapid clicks are safe.
- **Ellipsis range**: always show first and last, the current page and `siblingCount` on each side. If `totalPages <= 2 * siblingCount + 5` there is no room for gaps, so show all. Otherwise there are three cases: gap only on the right, gap only on the left, or gaps on both sides. Keeping the number of slots constant stops the control from jumping around.
- `useMemo` for the page numbers is cheap but optional. Wrap handlers in `useCallback` if they go to memoised children.
- This is **client-side** pagination (all data in memory). With server pagination, `totalItems` comes from the API and only one page of data is held.

## What to say in the interview
"I store only the current page. `totalPages`, the slice indexes and the `hasNext` flags are derived. I clamp the page when I read it, so shrinking the data or changing the page size never leaves me on an empty page. For the page buttons I always show the first and last page, the current page and its siblings, and use ellipses in between, keeping the slot count constant so the control does not jump. For huge datasets I would move to server pagination, preferably cursor based."

## Common mistakes
- Off-by-one errors: mixing 0-based and 1-based pages.
- Storing `totalPages` or `startIndex` in state, so they go stale.
- Not clamping after the data shrinks, showing "Page 7 of 3".
- Forgetting the last, shorter page (`slice` handles it if `endIndex` is capped).
- `Math.ceil(0 / 10)` is `0`, so you get zero pages and `NaN` maths. Use `max(1, ...)`.
- Using the page number as the `key` of list rows instead of the item id (rows remount on every page).
- Not resetting to page 1 when the filter or search term changes.

## Common follow-up questions
- Offset versus cursor pagination: when does each break (inserts during paging)?
- How would you sync the page with `?page=3` in the URL?
- How would you virtualise a very long list instead of paginating?
- How would you add "items per page" and keep the user near the same item?
