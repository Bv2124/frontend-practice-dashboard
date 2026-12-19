# Query params for search and pagination

**Query parameters (`?q=react&page=2`) carry optional, shareable state such as search text, filters and page numbers.** A list endpoint reads them from `req.nextUrl.searchParams`, validates them, and applies filter, sort and slice in that order.

## Analogy
A library catalogue desk: you say *"books about React, newest first, show me the second shelf of four"*. The clerk **finds** the matching books first, **orders** them, and only then **hands you the shelf** you asked for.

## Key points
- `req.nextUrl.searchParams.get("q")` returns `string | null`. Missing is `null`, not `""`.
- Pipeline: **filter, sort, count total, slice**. Counting after slicing gives wrong totals.
- Page math: `offset = (page - 1) * limit`, `totalPages = Math.ceil(total / limit)`, `hasNext = page < totalPages`.
- Always validate and cap `limit` so a client cannot ask for a million rows.
- Whitelist `sort` fields. Never use a raw query value as a property name or SQL column.
- Beyond the last page is an empty list with 200, because the collection exists, it is just empty at that offset.
- Offset pagination is simple but gets slow and unstable on big or changing data. **Cursor pagination** (`?after=<id>`) scales better.
- A `GET` handler that reads `req.nextUrl` or `req` is dynamic, so it is not cached at build time.

```ts
const sp = req.nextUrl.searchParams;
const page = Number(sp.get("page") ?? "1");
if (!Number.isInteger(page) || page < 1) return Response.json({ error: "page must be an integer >= 1" }, { status: 400 });
const items = all.filter(...).sort(...);
const data = items.slice((page - 1) * limit, page * limit);
```

## What to say in the interview
"I read the params, default the missing ones, and validate them: integers only, `limit` capped, sort fields whitelisted, otherwise 400. Then I filter, sort, take the total, and slice the page, returning the metadata the UI needs: page, limit, total, totalPages. For very large or live data I would move to cursor pagination, because offsets get slow and skip or repeat rows when data changes."

## Common mistakes
- Slicing before filtering, so the total and page are wrong.
- `Number(null)` is `0` and `Number("abc")` is `NaN`: unchecked conversions silently misbehave.
- No upper limit on page size.
- Using the sort value directly as a key without a whitelist.
- Returning 404 for an empty search result or a page past the end.
- Forgetting that `Array.prototype.sort` mutates, so copy first (or filter first, which creates a copy).

## Common follow-up questions
- Offset vs cursor pagination?
- How do you put filters in the page URL (`useSearchParams`, `searchParams` prop in a page)?
- How do you debounce search input on the client?
- How would the same endpoint look with a SQL database (`LIMIT`, `OFFSET`, `ILIKE`)?
