# Route handler: query string

**The query string (`?q=react&limit=2`) is read in a route handler with `req.nextUrl.searchParams`, a standard `URLSearchParams` object whose values are always strings or `null`.**
Convert numbers yourself and fall back to a default when the value is missing or invalid.

## Analogy
Query parameters are the **optional notes on a restaurant order**: "no onions", "two portions". The kitchen (handler) must cope with a missing note and with a note it cannot read ("two-ish"), by using its default recipe.

## Key points
- Use `NextRequest` (`import type { NextRequest } from "next/server"`) to get `req.nextUrl`.
- `searchParams.get("q")` returns `string | null`. `?? ""` gives a default.
- `searchParams.getAll("tag")` returns every value of a repeated key.
- `Number("abc")` is `NaN`; `Number(null)` is `0`. Check with `Number.isNaN` and a lower bound.
- Always set a default and a maximum `limit` so clients cannot ask for a million rows.
- Same effect without `NextRequest`: `new URL(req.url).searchParams`.
- A GET handler that reads the request is dynamic (not cached at build time).

## Syntax cheat sheet
```ts
// app/api/books/route.ts   (URL: /api/books?q=react&limit=2)
import type { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const q = searchParams.get("q") ?? "";
  const n = Number(searchParams.get("limit"));
  const limit = Number.isNaN(n) || n < 1 ? 3 : n;
  return Response.json({ q, limit });
}
```
Why: the path chooses the route, the query string only tweaks it, so it is optional input that must always have a safe default.

## What to say in the interview
"In a route handler I read the query string from `req.nextUrl.searchParams`. Values are strings or null, so I give `q` a default, parse `limit` with `Number`, guard against NaN and out-of-range values, and cap it on the server."

## Common mistakes
- Using the string `"2"` as a number (`"2" + 1` is `"21"`).
- Not handling `NaN` (`slice(0, NaN)` returns `[]`).
- Treating `null` as the text `"null"`.
- Forgetting to lower-case both sides in a case-insensitive search.
- No upper bound on `limit`.

## Common follow-up questions
- How would you add `?page=` and a `total` count?
- How do you read repeated params like `?tag=a&tag=b`?
- Where should validation of query params live as the API grows (for example a zod schema)?
