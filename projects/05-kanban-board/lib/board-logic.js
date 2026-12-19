/**
 * WHAT:  A pure function that moves a card to a column at an index. No I/O, no React.
 * WHY:   The server and the browser must agree on what "move" means. Sharing one pure function
 *        means the optimistic UI update and the saved result always match. It is also trivial to unit test.
 * HOW:
 *   1. Take the card out of the array.
 *   2. Find the cards that are already in the target column.
 *   3. Work out the array position that puts the card at `index` inside that column.
 *   4. Return a NEW array (never mutate: React state and "previous value for rollback" depend on that).
 * EDGE CASES: unknown id (returns the same array), index below 0 or past the end (clamped), empty column.
 * COMPLEXITY: O(n).
 */
export function moveCard(cards, id, column, index) {
  const current = cards.find((c) => c.id === id);
  if (!current) return cards;

  // STEP 1: remove the card, so the indexes below do not count it.
  const others = cards.filter((c) => c.id !== id);
  const moved = { ...current, column };

  // STEP 2: the cards of the target column, in board order.
  const inColumn = others.filter((c) => c.column === column);
  const wanted = Number.isInteger(index) ? Math.max(0, Math.min(index, inColumn.length)) : inColumn.length;

  // STEP 3: translate "position inside the column" into "position inside the whole array".
  let at;
  if (wanted < inColumn.length) at = others.indexOf(inColumn[wanted]); // before the card now at that slot
  else if (inColumn.length > 0) at = others.indexOf(inColumn[inColumn.length - 1]) + 1; // after the last card of the column
  else at = others.length; // empty column: the end of the array is fine

  // STEP 4: a brand new array.
  return [...others.slice(0, at), moved, ...others.slice(at)];
}
