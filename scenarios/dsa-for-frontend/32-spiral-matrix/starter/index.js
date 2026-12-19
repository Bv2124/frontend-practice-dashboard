/**
 * Implement spiralOrder(matrix): all elements in spiral order.
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function spiralOrder(matrix) {
  // TODO: return [] for an empty matrix (or one whose first row is empty).
  // TODO: keep top, bottom, left, right boundaries.
  // TODO: loop while top <= bottom && left <= right:
  // TODO:   read the top row, the right column, then (if rows remain) the bottom row
  // TODO:   and (if columns remain) the left column. Shrink the boundaries.
  return undefined;
}

// ---------- demo (do not change) ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show("1. 3x3 (expect [1,2,3,6,9,8,7,4,5]):", spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));
show("2. 3x4 (expect [1,2,3,4,8,12,11,10,9,5,6,7]):", spiralOrder([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]));
show("3. one row (expect [1,2,3]):", spiralOrder([[1, 2, 3]]));
show("4. one column (expect [1,2,3]):", spiralOrder([[1], [2], [3]]));
show("5. single (expect [7]):", spiralOrder([[7]]));
show("6. empty (expect []):", spiralOrder([]));
