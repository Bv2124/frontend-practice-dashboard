# Drag-and-drop reorder list (native events)

**Native drag and drop is a set of five browser events (`dragstart`, `dragover`, `drop`, `dragend`, ...) that you wire to React state.** The component remembers which item is dragged and where it is dropped, then produces a new array.

## Analogy
Think of a **queue of people holding numbered cards**. You pick one person up (dragstart), walk along the line (dragover) and put them down in a new spot (drop). Everyone else just shuffles one step to make room.

## Key points
- `draggable` on the element turns on the browser drag behaviour.
- `onDragStart` stores the id of the dragged item (state). Use the id, not the index, so the logic survives re-renders.
- `onDragOver` **must call `preventDefault()`**, otherwise the element is not a valid drop target and `onDrop` never fires.
- `onDrop` computes `from` and `to` indexes and calls a **pure** `moveItem(list, from, to)`.
- `onDragEnd` fires on the source whether or not the drop succeeded, so it is the right place to clear highlights.
- The helper copies the array first (`[...list]`), so state is never mutated.
- Keyboard users cannot drag. Provide **Move up / Move down** buttons that call the same helper, and an `aria-live` message.
- Use a stable `key` (the id), never the index, or React will reuse the wrong DOM nodes after a reorder.

## What to say in the interview
"I keep the list and the dragged id in state. Each row is draggable, `onDragOver` prevents default so the row accepts drops, and `onDrop` calls a pure `moveItem` helper that splices a copy of the array. `onDragEnd` resets the highlight. Because drag and drop is mouse only, I added Move up and Move down buttons using the same helper so keyboard and screen reader users get the feature too."

## Common mistakes
- Forgetting `preventDefault()` in `onDragOver` (nothing ever drops).
- Mutating the state array with `splice` directly.
- Using the array index as `key`, so rows flicker or swap state.
- Not clearing the hover indicator on `dragend` or `dragleave`.
- Computing the target index before removing the item and ending up off by one. Remove first, then insert at the target index.

## Common follow-up questions
- How do you support touch screens? (pointer events, or a library)
- How would you animate the reorder (FLIP technique)?
- What does `dataTransfer.effectAllowed` do?
- When is a library like dnd-kit worth it?
