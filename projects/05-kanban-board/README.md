# Kanban Board (Next.js + route handlers + JSON file)

A complete reference solution. Three columns (To do, In progress, Done), drag and drop cards between them,
add / rename / delete cards. Data is stored in `data/board.json` (created on first change; the first read shows demo cards). No database.

```bash
npm install
npm run dev      # http://localhost:3000 (or the PORT you set)
```

## API
| Method and path | Body | Answer |
|---|---|---|
| `GET /api/cards` | - | `200 { columns, cards }` |
| `POST /api/cards` | `{ title, column? }` | `201` card, `400` bad input |
| `PATCH /api/cards/:id` | `{ title?, column?, index? }` | `200` card, `400`, `404` |
| `DELETE /api/cards/:id` | - | `204`, `404` |

## 60-minute interview plan
| Minutes | What to build | What to say out loud |
|---|---|---|
| 0 to 5 | Clarify: fixed or editable columns? Ordering inside a column? Drag and drop required? Create the Next.js app. | "I will keep columns fixed and model the board as one flat ordered list of cards." |
| 5 to 15 | `lib/board-store.js` and `GET` / `POST /api/cards`. Test with curl. | "Array order is display order, so ordering needs no extra field." |
| 15 to 30 | `app/page.js`: load, render three columns by filtering the flat list, add a card, loading and error states. | "One source of truth in state. Columns are derived, not stored twice." |
| 30 to 45 | `lib/board-logic.js` `moveCard`, `PATCH` and `DELETE`, left / right buttons that call move. | "The move is a pure function shared by server and browser. Buttons first, so it works without a mouse." |
| 45 to 55 | HTML5 drag and drop (`dragstart`, `dragover` with `preventDefault`, `drop`), optimistic update with rollback. | "Update the UI first, roll back to the previous array if the request fails." |
| 55 to 60 | Trade-offs and next steps. | "Production: a database with positions (fractional indexing), auth, realtime sync, undo, tests, a drag library for touch screens." |

## Files
- `lib/board-logic.js` the pure `moveCard` function (shared by server and browser)
- `lib/board-store.js` JSON file storage with a write queue
- `app/api/cards/route.js` list and create
- `app/api/cards/[id]/route.js` move / rename and delete
- `app/page.js` the board UI (client component)
- `app/globals.css` styles
