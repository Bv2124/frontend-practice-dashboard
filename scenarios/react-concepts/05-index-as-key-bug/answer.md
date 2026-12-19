# Index as key bug

**A `key` tells React which element is "the same one" between renders; using the array index ties identity to position, not to the data.** When items are removed, inserted or reordered, state and DOM values end up on the wrong item.

## Analogy
Seat numbers on a train versus passenger names. If everyone shifts one seat after someone leaves, "seat 1" still has the same pillow and coat on it, but now a different person is sitting there.

## Key points
- Reconciliation matches old and new children by `key` (and type). Same key = update in place, keep state and DOM node.
- With index keys, removing the first item makes React *update* rows 0 and 1 with new props and *destroy* the last row. Local state, uncontrolled input values, focus and animations stay at the position.
- Index keys are fine for a list that is static (never reordered, filtered, inserted or removed) and has no local state in its rows.
- Use a stable id from the data. If none exists, generate one **once** when the item is created (for example `crypto.randomUUID()`), never in render.
- `Math.random()` as key forces a remount of every row on every render: slow and loses all state and focus.
- Keys only need to be unique among siblings.

## What to say in the interview
"Keys give list items a stable identity so React can match them between renders. With an index key, identity follows position, so after a delete or insert the wrong row keeps its local state or input value, and React destroys the wrong DOM node. I use the id from the data. Index keys are acceptable only for static lists with no state in the rows."

## Common mistakes
- Using index "because the lint rule wants a key".
- Generating keys inside `map` with `Math.random()` or `Date.now()`.
- Putting the key on an inner element instead of the element returned from `map`.

## Common follow-up questions
- Can you use `key` to reset a component's state on purpose? (Yes: change the key and the component remounts.)
- What happens if two siblings share a key?
- Does `key` get passed as a prop? (No, it is not readable in the child.)
