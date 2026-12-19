# Reference solution notes

The complete project is in `projects/05-kanban-board/`.

## Walkthrough
1. `lib/board-logic.js`: the pure `moveCard` function. It removes the card, finds the target column's cards, and inserts at the requested index. Used by the server AND the browser.
2. `lib/board-store.js`: reads and writes `data/board.json` (demo cards on first run); a queue serialises writes; `updateCard` renames or moves.
3. `app/api/cards/route.js`: `GET` returns columns and cards, `POST` validates and creates (201 / 400).
4. `app/api/cards/[id]/route.js`: `PATCH` renames or moves (400 / 404), `DELETE` removes (204 / 404).
5. `app/page.js`: one flat `cards` state, columns derived with `filter`; optimistic `move()` with rollback; HTML5 drag and drop plus left / right buttons.

## Things to say out loud
- Why one flat array and derived columns.
- Why the move is a pure function shared by server and browser.
- Why `onDragOver` must call `preventDefault()`.
- How rollback works (`previous` array).
- What you would change for production: positions with fractional indexes, auth, realtime, drag library for touch, tests.
