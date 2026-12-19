/**
 * WHAT:  spiralOrder(matrix) returns every element in spiral order.
 * WHY:   A favourite boundary-handling question. It checks careful index work
 *        and whether you notice the single row / single column traps.
 * HOW:
 *   1. Keep four boundaries: top, bottom, left, right.
 *   2. Read the top row, then the right column.
 *   3. If rows remain read the bottom row; if columns remain read the left column.
 *   4. Shrink all boundaries and repeat until they cross.
 * EDGE CASES: empty matrix, one row, one column, 1x1, wide, tall, odd and even sizes.
 * COMPLEXITY: O(rows * cols) time, O(1) extra space (besides the output array).
 */
import assert from "node:assert";

function spiralOrder(matrix) {
  // STEP 1: guard against [] and [[]]. Both mean "no elements".
  if (matrix.length === 0 || matrix[0].length === 0) return [];

  const result = [];
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;

  // STEP 2: one loop iteration peels one ring off the matrix.
  // Analogy: peeling an orange in a single strip.
  while (top <= bottom && left <= right) {
    // Top row, left to right.
    for (let col = left; col <= right; col++) {
      result.push(matrix[top][col]);
    }
    top++;

    // Right column, top to bottom.
    for (let row = top; row <= bottom; row++) {
      result.push(matrix[row][right]);
    }
    right--;

    // STEP 3: bottom row, right to left. Only if a row is still left.
    // COMMON MISTAKE: skipping this guard reads a single row twice.
    if (top <= bottom) {
      for (let col = right; col >= left; col--) {
        result.push(matrix[bottom][col]);
      }
      bottom--;
    }

    // STEP 4: left column, bottom to top. Only if a column is still left.
    // INTERVIEW TIP: say "the two guards protect single rows and single columns".
    if (left <= right) {
      for (let row = bottom; row >= top; row--) {
        result.push(matrix[row][left]);
      }
      left++;
    }
  }

  return result;
}

// ---------- demo and checks ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show("1. 3x3:", spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));
show("2. 3x4:", spiralOrder([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]));
show("3. one row:", spiralOrder([[1, 2, 3]]));
show("4. one column:", spiralOrder([[1], [2], [3]]));
show("5. single:", spiralOrder([[7]]));
show("6. empty:", spiralOrder([]));

assert.deepStrictEqual(spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), [1, 2, 3, 6, 9, 8, 7, 4, 5]);
assert.deepStrictEqual(
  spiralOrder([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]),
  [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]
);
assert.deepStrictEqual(spiralOrder([[1, 2, 3, 4], [5, 6, 7, 8]]), [1, 2, 3, 4, 8, 7, 6, 5]);
assert.deepStrictEqual(spiralOrder([[1, 2], [3, 4], [5, 6]]), [1, 2, 4, 6, 5, 3]);
assert.deepStrictEqual(spiralOrder([[1, 2, 3]]), [1, 2, 3]);
assert.deepStrictEqual(spiralOrder([[1], [2], [3]]), [1, 2, 3]);
assert.deepStrictEqual(spiralOrder([[7]]), [7]);
assert.deepStrictEqual(spiralOrder([[1, 2], [3, 4]]), [1, 2, 4, 3]);
assert.deepStrictEqual(spiralOrder([]), []);
assert.deepStrictEqual(spiralOrder([[]]), []);

// Input must not change.
const input = [[1, 2, 3], [4, 5, 6]];
spiralOrder(input);
assert.deepStrictEqual(input, [[1, 2, 3], [4, 5, 6]]);

// Property: for many sizes every cell appears exactly once.
for (let rows = 1; rows <= 8; rows++) {
  for (let cols = 1; cols <= 8; cols++) {
    const matrix = Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => r * cols + c));
    const order = spiralOrder(matrix);
    assert.strictEqual(order.length, rows * cols, `${rows}x${cols}: wrong length`);
    assert.strictEqual(new Set(order).size, rows * cols, `${rows}x${cols}: duplicate element`);
    assert.strictEqual(order[0], 0); // always starts top left
  }
}

console.log("7. all checks passed");
