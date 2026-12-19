# Cursor pagination

**Cursor pagination asks the server for "the next items after this bookmark" instead of "page number N".** The server returns a `nextCursor` token and the client sends it back unchanged to get the following page.

## Analogy
Reading a long book with a **bookmark**. You never say "open page 40" (offset). You say "continue from my bookmark". If someone inserts new pages at the front of the book, your bookmark still points at the same sentence.

## Key points
- Response shape: `{ items, nextCursor }`. `nextCursor === null` means the last page.
- The cursor is **opaque**. Often it is an encoded last id or timestamp. The client never parses it.
- Stable under inserts and deletes. Offset pagination (`?page=2&limit=10`) repeats or skips items when the list changes between requests.
- Efficient on the server: `WHERE id < :lastId ORDER BY id DESC LIMIT n` uses an index. `OFFSET 100000` scans and discards rows.
- Trade off: no "jump to page 17" and usually no total count.
- Client state: `items`, `cursor`, `done`, `loading`. Move the cursor only after a **successful** response.
- Guard against double loads (return the in-flight promise) and stale responses (generation counter after `reset`).

| | Offset / page | Cursor |
|---|---|---|
| Jump to page N | yes | no |
| Stable when data changes | no (duplicates / skips) | yes |
| Cost on deep pages | grows | constant with an index |
| Good for | admin tables, page numbers | feeds, infinite scroll |

```js
const page = await fetchPage({ cursor, limit });   // send the cursor unchanged
items = [...items, ...page.items];
cursor = page.nextCursor;                           // null means done
```

## What to say in the interview
"I would use cursor pagination for a feed because it is stable when new items arrive and it stays fast on deep pages. On the client I keep the items, the cursor and a done flag. loadMore returns the in-flight promise so a double scroll event does not fetch twice, I only advance the cursor on success so a failure can retry, and I ignore responses that belong to an older generation after a reset or a filter change."

## Common mistakes
- Treating the cursor as a number and doing math on it.
- Updating the cursor before the request succeeds, so a failure skips a page.
- Two concurrent `loadMore` calls with the same cursor producing duplicate items.
- Not resetting items and cursor when filters change (and not dropping late responses).
- Using the array index as the React key instead of the item id.

## Common follow-up questions
- Why do offsets produce duplicates when new items are inserted?
- How would you build infinite scroll with an IntersectionObserver on top of this?
- How would you support "load previous" (a `prevCursor`)?
- What would you put inside the cursor, and how do you stop users from tampering with it?
