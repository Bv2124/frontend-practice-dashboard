# Route handler: query string

Write `GET /api/books` that supports two query parameters: `?q=` (search text) and `?limit=` (how many results).

## Requirements
- Type the request as `NextRequest` so `req.nextUrl.searchParams` is available.
- `q`: case-insensitive "title contains". Missing `q` means "match everything".
- `limit`: a number. Missing, not a number, or below 1 means the default **3**.
- Return `{ "q": ..., "limit": ..., "count": ..., "results": [titles] }` with status 200.

## Syntax you need
```ts
import type { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;     // URLSearchParams
  const city = searchParams.get("city");    // string, or null when the key is absent
  const name = searchParams.get("name") ?? "guest"; // default for a missing key
  return Response.json({ city, name });
}
```

Query values are strings, so numbers need a conversion and a check:

```ts
const n = Number(searchParams.get("page"));   // "abc" -> NaN, missing -> 0
const page = Number.isNaN(n) || n < 1 ? 1 : n;
```

Case-insensitive contains: `text.toLowerCase().includes(needle.toLowerCase())`.

## How it is checked
Press **Run**. Compare each response with this table (all status `200`).

| Request | `limit` | `count` | `results` |
|---|---|---|---|
| `GET /api/books` | 3 | 3 | JavaScript: The Good Parts, Eloquent JavaScript, React Up and Running |
| `GET /api/books?q=java` | 3 | 2 | JavaScript: The Good Parts, Eloquent JavaScript |
| `GET /api/books?limit=2` | 2 | 2 | JavaScript: The Good Parts, Eloquent JavaScript |
| `GET /api/books?limit=abc` | 3 | 3 | the same three as the first row |
| `GET /api/books?q=REACT&limit=1` | 1 | 1 | React Up and Running |

`501` means the starter is still there.
