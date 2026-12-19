# Kanban board

**A Kanban board is a list of cards grouped by column, where moving a card changes its column and its place in that column.** The core design question is how to store order; the core UI question is how to make a move feel instant and still be safe.

## Analogy
Sticky notes on a whiteboard. Moving a note is one quick action for you (the optimistic update). Someone else photographs the board afterwards (the server save). If the photo fails, you put the note back where it was (rollback).

## Key points
- **One flat array** of cards, each with a `column` id. The array order is the display order. Columns are derived with `filter`, never stored twice.
- **Move = pure function** `moveCard(cards, id, column, index)`: remove the card, find the cards of the target column, insert at the right place, return a **new** array. Sharing it between server and browser guarantees both agree.
- **Optimistic update with rollback:** `const previous = cards; setCards(next); try { await api } catch { setCards(previous) }`.
- **Native drag and drop** needs `draggable`, `onDragStart`, `onDragOver` with `preventDefault()` (else no drop is allowed) and `onDrop`. Stop propagation when a card inside a column handles its own drop.
- **Accessibility:** drag and drop is mouse only. Left / right buttons with `aria-label` give keyboard users the same power.
- **Write queue on the server** so two quick moves cannot overwrite each other in the JSON file.
- Status codes: 201 create, 204 delete, 400 bad input, 404 missing card.

## What to say in the interview
"I model the board as one ordered array of cards with a column id, and derive each column with filter, so there is a single source of truth. I put the move logic in a pure function that the server and the UI share. In the UI I update optimistically, keep the previous array, and roll back with an error message if the PATCH fails. I build the move buttons before drag and drop, because they are accessible and prove the logic. For production I would store order with fractional indexes so a move touches one row, add auth, realtime sync, and use a drag library for touch support."

## Common mistakes
- Storing cards inside each column AND in a flat list, so the two drift apart.
- Mutating state (`cards.push`, `splice`) instead of creating a new array. React may not re-render and rollback breaks.
- Forgetting `preventDefault()` in `onDragOver`, so `onDrop` never fires.
- A card's `onDrop` bubbling up and triggering the column's `onDrop` too.
- Index maths that forgets the dragged card is still in the list (moving down inside the same column is off by one).
- No rollback: the UI shows a move the server never saved.

## Common follow-up questions
- How would you store order in a database? (A `position` number per card; fractional indexing or "lexorank" so inserting between two cards needs one update.)
- How would you handle two users moving cards at once? (Server is the source of truth; websockets or polling; last write wins or operational transforms for conflicts.)
- How would you make it accessible? (Move buttons, focus management, live region announcing "Moved to Done".)
- How would you test it? (Unit test `moveCard`; component test with mocked `fetch`; one end to end drag test.)
