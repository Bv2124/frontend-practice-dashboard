# Query params for search and pagination

Build a `GET /api/books` endpoint that supports **search, filter, sort and pagination** through the query string.

## Files
| File | Route | Verb |
|---|---|---|
| `db.ts` | (12 books, given) | |
| `books/route.ts` | `/api/books` | `GET` |

## Query parameters
| Param | Default | Rules |
|---|---|---|
| `q` | none | case insensitive match in `title` **or** `author` |
| `genre` | none | exact match (`web`, `backend`, `design`) |
| `sort` | `id` | one of `id`, `title`, `year`. Anything else is **400** |
| `order` | `asc` | `asc` or `desc`. Anything else is **400** |
| `page` | `1` | integer >= 1, otherwise **400** |
| `limit` | `5` | integer from 1 to 10, otherwise **400** |

## Response (200)
```json
{
  "data": [ { "id": 1, "title": "...", "author": "...", "genre": "web", "year": 2020 } ],
  "page": 1,
  "limit": 5,
  "total": 12,
  "totalPages": 3,
  "hasNext": true
}
```
- `total` counts the matches **before** pagination.
- A page past the end returns `200` with `data: []` (not a 404).
- Invalid params return `400 { "error": "..." }` that names the bad param.

Press **Run** to fire ten requests covering defaults, search, filters, sorting, paging and every error.
