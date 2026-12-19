# Server-side pagination

The server owns 53 users and never sends them all at once. `fakeApi.js` gives you `fetchUsers({ page, pageSize })` (500 ms delay, works offline). Build a table that loads one page at a time.

## The API
| Call | Resolves with |
|---|---|
| `fetchUsers({ page: 2, pageSize: 8 })` | `{ items, total, page, pageSize, totalPages }` |

`apiConfig.mode` is `"ok"` or `"error"` (use the **Simulate** dropdown and **Reload** button already in the app).

## Requirements
1. Use a page size of **8**. Fetch page 1 on mount.
2. Show the 8 users of the current page, plus `Page X of Y` and `53 users in total` using the server's numbers.
3. **Prev** and **Next** buttons. Prev is disabled on page 1, Next on the last page. Both are disabled until the first response arrives.
4. While a page loads, keep the previous rows visible (faded) and show `Loading...`. Do not blank the list.
5. If a request fails, show the error and a **Retry** button.
6. Clicking Next several times quickly must end on the right page with the right rows (ignore stale responses).
7. No state updates after unmount.

## Acceptance checklist
- [ ] First load shows `Loading...` then User 1 to User 8 and `Page 1 of 7`
- [ ] Next shows User 9 to User 16 with the old rows faded in between
- [ ] On page 7 only 5 rows are shown (User 49 to 53) and Next is disabled
- [ ] Click Next three times fast: ends on a consistent page (rows match `Page X of Y`)
- [ ] Simulate **Error** then Next: error message with **Retry**; back to **OK** then Retry works
