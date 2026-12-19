# Your workspace

Build the app in your own folder or editor. Suggested order:

1. Storage in `lib/board-store.js` (JSON file, write queue) and `GET` / `POST /api/cards`
2. The board UI: load, render three columns by filtering one flat `cards` array, add a card
3. A pure `moveCard(cards, id, column, index)` function, `PATCH` / `DELETE /api/cards/[id]`, left / right buttons
4. Native drag and drop (`onDragOver` + `preventDefault`, `onDrop`), optimistic update with rollback
5. Validation, status codes, loading / error states, polish

Time budget: 60 minutes. See `projects/05-kanban-board/README.md` for the plan.
