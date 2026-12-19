# Data table with sort, filter and pagination

**The visible page is derived: rows go through filter, then sort, then slice on every render.** Only the controls (query, department, sort, page, page size) are state.

## Analogy
Think of a **library catalogue on a screen**. The books on the shelves never move. You type a search (filter), choose "order by author" (sort) and the screen shows only page 3 of the results (pagination). Change the search and the screen goes back to page 1, because page 3 of a new result list is meaningless.

## Key points
- Pipeline order: **filter, sort, paginate**. Filtering first means total count and page count are right; sorting before slicing means the sort applies to everything, not just the visible page.
- State is minimal: `query`, `department`, `sort` (`null` or `{ key, dir }`), `page`, `pageSize`.
- Derived: `filtered`, `sorted`, `totalPages = Math.max(1, Math.ceil(n / pageSize))`, `pageRows`, the "Showing A-B of N" text.
- Sorting mutates, so always sort a copy. The result of `filter` is already a new array, so `filtered.sort` is safe; sorting `ROWS` directly is a bug.
- Comparator: numbers `a - b`, strings `localeCompare`, then multiply by `-1` for descending. The third click on a header clears the sort and restores the original order.
- Page reset: do it in the **event handlers** that change filter, sort or page size. It is simpler and cheaper than an effect that watches them. Also clamp with `Math.min(page, totalPages)` as a safety net.
- `useMemo` for the pipeline is reasonable here (hundreds or thousands of rows); it is not needed for correctness.
- Accessibility: real `<table>`, `<th scope="col">` with `aria-sort`, a button inside the header (keyboard and screen reader friendly), a hidden `<caption>`, labelled inputs, a live region for the "Showing" text.
- Empty state: a single row with `colSpan` equal to the column count.
- Money formatting with `toLocaleString("en-US")`.
- Scaling: beyond a few thousand rows move filter, sort and paging to the server (the same state shape becomes the query parameters) or virtualise the rows.

## What to say in the interview
"I keep only the control values in state and derive the page: filter by text and department, sort a copy with a column-aware comparator, then slice the current page. Header clicks cycle ascending, descending and none and I expose that with aria-sort. Changing any filter or the page size resets to page 1 inside the handler, and I clamp the page so it can't exceed the page count. With much more data I would push the same parameters to the server and put them in the URL."

## Common mistakes
- Paginating before filtering (wrong totals) or sorting only the visible page.
- Mutating `ROWS` with `sort` so the "no sort" state can never restore the original order.
- Sorting salaries as strings (`"100000" < "48000"`).
- Staying on page 4 after a filter leaves only 2 pages, which shows an empty table.
- Storing `filteredRows` or `totalPages` in state.
- Index as key (use `row.id`) and a clickable `<th>` instead of a button.
- Division by zero or zero pages when the result is empty.

## Common follow-up questions
- How would this change with server-side pagination?
- How do you persist the table state in the URL?
- How would you virtualise a huge table?
