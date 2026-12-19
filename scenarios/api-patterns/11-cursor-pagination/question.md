# Cursor pagination

A feed API returns items **newest first** in pages. Instead of `?page=2`, every response includes a `nextCursor`, an opaque token that says "continue after the last item you saw".

```
fetchPage({ cursor: null, limit: 5 })   -> { items: [25,24,23,22,21], nextCursor: "..." }
fetchPage({ cursor: "...",  limit: 5 })  -> { items: [20,19,18,17,16], nextCursor: "..." }
last page                                -> { items: [...], nextCursor: null }
```

Write `createPaginator(fetchPage, { limit = 5 })` that returns:

| Method | Behaviour |
|---|---|
| `loadMore()` | Fetches the next page and appends it. Returns a Promise of the new items. |
| `items()` | All items loaded so far (a copy). |
| `hasMore()` | `false` after the page with `nextCursor === null`. |
| `reset()` | Starts over from the first page and clears the items. |

## Rules
1. `loadMore()` while a request is running returns the **same promise** (no duplicate fetch).
2. After the last page, `loadMore()` resolves with `[]` and does not call the API.
3. If a request fails, the cursor does **not** move, so calling `loadMore()` again retries the same page.
4. A response that arrives after `reset()` must be thrown away.
5. Inserting a new item at the top of the feed while paging must **not** cause duplicates or skips (this is why cursors beat offsets).

The API (`fakeApi`) is already written in the file. Do not change it. Make the demo checks pass.
