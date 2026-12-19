# Basic kanban board

**A kanban board is a list of cards where each card has a status, and each column is a filtered view of that list.** Moving a card means changing one field, nothing more.

## Analogy
Think of **sticky notes on a whiteboard**. Each note has a colour dot saying which stage it is in. The columns on the board are only a way of grouping the notes by that dot. To move a note you change its dot, you do not copy it between lists.

## Key points
- **Normalize the state**: one array `cards = [{ id, title, status }]`. Three separate arrays (`todo`, `doing`, `done`) make every move a remove plus insert across two arrays and invite bugs.
- A column is derived: `cards.filter(c => c.status === column.id)`. The count is `.length` of that.
- Moving is `map` with a spread: `c.id === id ? { ...c, status } : c`. Immutable, one line.
- Column order is data (`COLUMNS` array), so neighbours are found with `index - 1` and `index + 1`. No hard coded `if (status === "todo")`.
- Each `Column` owns its input draft in local state. Lifting it up would re-render the whole board on each keystroke for no benefit.
- Ids: a counter in a `useRef` (or `crypto.randomUUID()`), never the array index.
- Accessibility: `aria-label` on icon-like buttons, `section` with `aria-labelledby` for columns.
- Native drag and drop would simply call the same `moveCard(id, status)` function.

## What to say in the interview
"I normalise the data: one cards array with a status per card. Each column filters it, so moving a card is a single immutable map that changes the status. Column order is a config array, so the left and right buttons are index arithmetic. Each column has a controlled input for adding. The same `moveCard` function could be called from a drag and drop handler later."

## Common mistakes
- Three arrays in state, then trying to move an item between them (easy to duplicate or lose a card).
- Mutating a card (`card.status = ...`) and calling `setCards([...cards])`.
- Using the index as key, so cards lose their identity after a move.
- Not trimming the title, so users can add blank cards.
- Letting the first column's left button do something weird instead of disabling it.

## Common follow-up questions
- How would you add native drag and drop between columns?
- How would you persist the board?
- How would you keep an order inside each column?
- When would `useReducer` or Zustand be better here?
