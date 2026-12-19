# Route handler CRUD

Build a tiny **todo API** the way you would in the Next.js App Router, with data kept **in memory**.

## Files
| File | Route | Verbs |
|---|---|---|
| `db.ts` | (shared in-memory data) | |
| `todos/route.ts` | `/api/todos` | `GET` list, `POST` create |
| `todos/[id]/route.ts` | `/api/todos/:id` | `GET` one, `PUT` update, `DELETE` remove |

## Rules
- `POST` with a missing or empty `title` → **400** `{ "error": "title is required" }`.
- `POST` success → **201** with the new todo `{ id, title, done: false }`.
- Unknown id → **404** `{ "error": "Todo not found" }`.
- `DELETE` success → **204** with no body.

Press **Run**: the runner fires the requests listed above at your handlers and prints each status, header and body.
