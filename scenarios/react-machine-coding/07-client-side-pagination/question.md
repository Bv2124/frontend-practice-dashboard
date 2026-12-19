# Client-side pagination

`data.js` exports `EMPLOYEES` (47 items) and `PAGE_SIZES` (`[5, 10, 20]`). All the data is already in the browser: show it one page at a time.

## Requirements
1. Show only the items of the current page. The default page size is **10**.
2. **Prev** and **Next** buttons. Prev is disabled on the first page, Next on the last page.
3. Numbered page buttons (one for each page). The current page has `aria-current="page"` and looks highlighted. Clicking a number jumps to it.
4. A page size `<select>` (5, 10, 20). Changing it goes back to page 1.
5. A summary line like `Showing 11-20 of 47`. The last page is partial, so with size 10 it must say `Showing 41-47 of 47`.
6. Page and page size are the only state. Total pages, the slice and the summary are derived.

## Expected behaviour (47 items)
| Page size | Pages | Last page shows |
|---|---|---|
| 5 | 10 | `Showing 46-47 of 47` (2 items) |
| 10 | 5 | `Showing 41-47 of 47` (7 items) |
| 20 | 3 | `Showing 41-47 of 47` (7 items) |

## Acceptance checklist
- [ ] First load shows Employee 1 to 10 and `Showing 1-10 of 47`
- [ ] Prev is disabled on page 1; Next goes to page 2
- [ ] Clicking page `5` shows Employee 41 to 47 and disables Next
- [ ] Page size 5 shows 10 page buttons; page size 20 shows 3
- [ ] Being on page 5 and switching to page size 20 lands on page 1 (not on an empty page)
- [ ] The highlighted page button always matches the data shown
