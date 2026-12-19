# Client-side pagination

**Pagination shows a slice of a list.** With all the data already in memory, the slice is pure arithmetic: `slice((page - 1) * size, page * size)`.

## Analogy
A book: the whole story exists, but you only read the page you are on. The page number is a bookmark, the page size is how many lines fit on a page.

## Key points
- State: `page` and `pageSize`. Derived: `totalPages`, `start`, `end`, the visible slice, the summary text.
- `totalPages = Math.max(1, Math.ceil(total / pageSize))`. The `Math.max(1, ...)` keeps an empty list on page 1 of 1.
- The last page is usually partial: `end = Math.min(page * pageSize, total)`.
- **Reset to page 1** when the page size changes (or when a filter changes). Otherwise page 5 with size 20 does not exist.
- Buttons: `type="button"`, `disabled` at the ends, `aria-current="page"` for the current number, an accessible `<nav aria-label="Pagination">`.
- Client side is simple and instant but loads everything up front. It is fine for hundreds or a few thousand rows, not for millions (use server side pagination).

## What to say in the interview
"I store the page and the page size, and derive everything else: total pages with ceil, the slice with start and end indexes, and the summary text. When the page size changes I reset to page 1 so I never land on a page that does not exist. If the data got big or lived on a server, I would switch to server side pagination and fetch one page at a time."

## Common mistakes
- Storing the sliced list in state.
- Off by one errors: mixing 0 based and 1 based pages.
- Forgetting the partial last page, or showing `Showing 41-50 of 47`.
- Not resetting the page when the page size changes.
- Index as key for a list that changes per page (use the `id`).

## Common follow-up questions
- How would you render page numbers with ellipsis for 500 pages?
- What happens when items are deleted and the current page becomes empty?
- When do you switch to server side pagination?
- How do you put the page in the URL?
