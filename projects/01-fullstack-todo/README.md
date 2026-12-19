# Full-stack Todo (Next.js + route handlers + JSON file)

A complete reference solution. Data is stored in `data/todos.json` (created on first use). No database.

```bash
npm install
npm run dev      # http://localhost:3000 (or the PORT you set)
```

## 60-minute interview plan
| Minutes | What to build | What to say out loud |
|---|---|---|
| 0 to 5 | Clarify: fields, features, "is auth needed?" Create the Next.js app. | "I will start with list + add, then toggle + delete, then polish." |
| 5 to 15 | `lib/todos-store.js` and `GET` / `POST /api/todos`. Test with the browser or curl. | "API first, so the UI has something real to call." |
| 15 to 30 | `app/page.js`: load, list, add. Loading, error and empty states. | "Three states: loading, error, empty. Never a blank screen." |
| 30 to 45 | `PUT` and `DELETE /api/todos/[id]`, toggle and delete in the UI. | "Status codes: 201 create, 204 delete, 404 missing, 400 bad input." |
| 45 to 55 | Validation, error messages, basic styling, disable button while saving. | "Server validates even if the UI does too." |
| 55 to 60 | Walk through trade-offs and next steps. | "File storage is for the demo. In production: a database, auth, tests, optimistic updates." |

## Files
- `lib/todos-store.js` JSON file storage with a write queue
- `app/api/todos/route.js` list and create
- `app/api/todos/[id]/route.js` update and delete
- `app/page.js` the UI (client component)
