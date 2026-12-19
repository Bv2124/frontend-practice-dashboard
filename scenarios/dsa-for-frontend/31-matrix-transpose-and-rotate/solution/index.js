/**
 * WHAT:  transpose and 90 degree rotations of a 2D array (new matrix and in place).
 * WHY:   Tests index arithmetic on 2D arrays, off by one care and the idea of
 *        composing two simple operations (transpose + reverse) into a rotation.
 * HOW:
 *   1. transpose: result[c][r] = matrix[r][c] with swapped dimensions.
 *   2. clockwise = transpose, then reverse each row.
 *   3. counter clockwise = transpose, then reverse the order of the rows.
 *   4. in place (square only): swap across the diagonal, then reverse each row.
 * EDGE CASES: empty matrix, 1x1, one row, one column, non square, odd/even size.
 * COMPLEXITY: O(rows * cols) time. New matrix: O(rows * cols) space. In place: O(1).
 */
import assert from "node:assert";

function transpose(matrix) {
  // STEP 1: no rows means nothing to do (and matrix[0] would be undefined).
  if (matrix.length === 0) return [];

  const rows = matrix.length;
  const cols = matrix[0].length;

  // STEP 2: the new matrix has `cols` rows and `rows` columns.
  // COMMON MISTAKE: new Array(cols).fill([]) makes every row the SAME array.
  const result = Array.from({ length: cols }, () => new Array(rows));

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      result[c][r] = matrix[r][c];
    }
  }
  return result;
}

function rotateClockwise(matrix) {
  // STEP 3: transpose, then flip every row left to right.
  // Analogy: mirror the photo on its diagonal, then mirror each line.
  return transpose(matrix).map((row) => row.reverse());
}

function rotateCounterClockwise(matrix) {
  // STEP 4: transpose, then flip the order of the rows (top becomes bottom).
  return transpose(matrix).reverse();
}

function rotateInPlace(matrix) {
  const n = matrix.length;

  // STEP 5: swap across the main diagonal. Only j > i, or each pair swaps twice.
  // INTERVIEW TIP: say "in place only works for square matrices".
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
  }

  // STEP 6: reverse every row. This finishes the clockwise rotation.
  for (const row of matrix) {
    row.reverse();
  }
  return matrix;
}

// ---------- demo and checks ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show("1. transpose 2x3:", transpose([[1, 2, 3], [4, 5, 6]]));
show("2. clockwise 2x2:", rotateClockwise([[1, 2], [3, 4]]));
show("3. clockwise 2x3:", rotateClockwise([[1, 2, 3], [4, 5, 6]]));
show("4. counter clockwise 2x2:", rotateCounterClockwise([[1, 2], [3, 4]]));
show("5. in place 3x3:", rotateInPlace([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));
show("6. empty:", transpose([]));

assert.deepStrictEqual(transpose([[1, 2, 3], [4, 5, 6]]), [[1, 4], [2, 5], [3, 6]]);
assert.deepStrictEqual(transpose([[1, 2], [3, 4]]), [[1, 3], [2, 4]]);
assert.deepStrictEqual(transpose([[1]]), [[1]]);
assert.deepStrictEqual(transpose([[1, 2, 3]]), [[1], [2], [3]]); // one row -> one column
assert.deepStrictEqual(transpose([[1], [2], [3]]), [[1, 2, 3]]);
assert.deepStrictEqual(transpose([]), []);

assert.deepStrictEqual(rotateClockwise([[1, 2], [3, 4]]), [[3, 1], [4, 2]]);
assert.deepStrictEqual(rotateClockwise([[1, 2, 3], [4, 5, 6]]), [[4, 1], [5, 2], [6, 3]]);
assert.deepStrictEqual(rotateClockwise([[1]]), [[1]]);
assert.deepStrictEqual(rotateClockwise([]), []);
assert.deepStrictEqual(rotateCounterClockwise([[1, 2], [3, 4]]), [[2, 4], [1, 3]]);
assert.deepStrictEqual(rotateCounterClockwise([[1, 2, 3], [4, 5, 6]]), [[3, 6], [2, 5], [1, 4]]);

// The new matrix versions must not change the input.
const input = [[1, 2, 3], [4, 5, 6]];
rotateClockwise(input);
rotateCounterClockwise(input);
transpose(input);
assert.deepStrictEqual(input, [[1, 2, 3], [4, 5, 6]]);

// Four quarter turns bring the matrix back; clockwise then counter clockwise too.
const rect = [[1, 2, 3], [4, 5, 6]];
let turned = rect;
for (let i = 0; i < 4; i++) turned = rotateClockwise(turned);
assert.deepStrictEqual(turned, rect);
assert.deepStrictEqual(rotateCounterClockwise(rotateClockwise(rect)), rect);

// In place: same object, same result as the new matrix version.
const square = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
const returned = rotateInPlace(square);
assert.strictEqual(returned, square);
assert.deepStrictEqual(square, [[7, 4, 1], [8, 5, 2], [9, 6, 3]]);
assert.deepStrictEqual(rotateInPlace([[1, 2], [3, 4]]), [[3, 1], [4, 2]]);
assert.deepStrictEqual(rotateInPlace([[1]]), [[1]]);
assert.deepStrictEqual(rotateInPlace([]), []);

const bigSquare = Array.from({ length: 50 }, (_, r) => Array.from({ length: 50 }, (_, c) => r * 50 + c));
const expected = rotateClockwise(bigSquare);
assert.deepStrictEqual(rotateInPlace(bigSquare.map((row) => [...row])), expected);

console.log("7. all checks passed");
