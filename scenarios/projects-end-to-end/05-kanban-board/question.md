# Kanban board

Build a Kanban board end to end in **60 minutes**: a small Next.js app where cards move between columns.

## Requirements
1. Three fixed columns: **To do**, **In progress**, **Done**. Each column shows how many cards it holds.
2. Add a card to any column, rename a card, delete a card.
3. Move a card to another column (and to a chosen position) by **dragging and dropping**.
4. Also provide **left / right buttons** on each card so the board works with a keyboard.
5. Moves feel instant (**optimistic update**) and are **undone with an error message** if the server fails.
6. A real API with route handlers and data in a **local JSON file** (no database). Card order must survive a page reload.
7. Loading and error states. Validate on the server (400 for bad input, 404 for a missing card).

## API shape (suggested)
| Request | Result |
|---|---|
| `GET /api/cards` | `{ columns, cards }` |
| `POST /api/cards` with `{ title, column }` | `201` and the new card |
| `PATCH /api/cards/:id` with `{ title? , column?, index? }` | `200` and the card (`index` = position inside the target column) |
| `DELETE /api/cards/:id` | `204` |

## Edge cases to handle
- Dropping a card on an **empty column**.
- Dropping a card **on itself** (nothing should happen).
- An unknown column or card id.
- Two quick moves in a row (the server must not lose one of them).

## How to practise
- Try it in your own editor first, using the plan in `projects/05-kanban-board/README.md` as a time budget (read only the timeline, not the code).
- Then use **Install & Run** on the *Try it* tab to run the reference solution, and compare.
