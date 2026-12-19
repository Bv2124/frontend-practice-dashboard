/**
 * WHAT:  pascalTriangle(numRows) and getRow(rowIndex) for Pascal's triangle.
 * WHY:   A friendly dynamic programming warm-up: build the next result from
 *        the previous one, then optimise memory (single row, right to left).
 * HOW:
 *   1. Row 0 is [1]. Every row starts and ends with 1.
 *   2. Inner value = previous[j - 1] + previous[j].
 *   3. For one row, reuse a single array and update it from right to left.
 * EDGE CASES: 0 rows, 1 row, row index 0, invalid input, big rows (precision).
 * COMPLEXITY: pascalTriangle O(n^2) time and space. getRow(k) O(k^2) time, O(k) space.
 */
import assert from "node:assert";

function assertValid(value) {
  if (!Number.isInteger(value) || value < 0) {
    throw new RangeError("value must be an integer >= 0");
  }
}

function pascalTriangle(numRows) {
  assertValid(numRows);

  const triangle = [];

  for (let i = 0; i < numRows; i++) {
    // STEP 1: row i has i + 1 values. Both edges are 1.
    // COMMON MISTAKE: new Array(n).fill([]) shares ONE inner array between rows.
    const row = new Array(i + 1).fill(1);

    // STEP 2: inner values are the sum of the two values above.
    // Analogy: each peg receives from the two pegs above it.
    const previous = triangle[i - 1];
    for (let j = 1; j < i; j++) {
      row[j] = previous[j - 1] + previous[j];
    }

    triangle.push(row);
  }
  return triangle;
}

function getRow(rowIndex) {
  assertValid(rowIndex);

  // STEP 3: start with row 0 and grow it one row at a time inside the SAME array.
  const row = [1];

  for (let i = 1; i <= rowIndex; i++) {
    row.push(1); // the new right edge

    // STEP 4: go RIGHT to LEFT so row[j - 1] still holds the OLD value.
    // INTERVIEW TIP: left to right would read values we already overwrote.
    for (let j = i - 1; j >= 1; j--) {
      row[j] += row[j - 1];
    }
  }
  return row;
}

// ---------- demo and checks ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show("1. one row:", pascalTriangle(1));
show("2. five rows:", pascalTriangle(5));
show("3. zero rows:", pascalTriangle(0));
show("4. getRow(0):", getRow(0));
show("5. getRow(4):", getRow(4));
console.log("6. getRow(30)[15]:", getRow(30)[15]);

assert.deepStrictEqual(pascalTriangle(0), []);
assert.deepStrictEqual(pascalTriangle(1), [[1]]);
assert.deepStrictEqual(pascalTriangle(2), [[1], [1, 1]]);
assert.deepStrictEqual(pascalTriangle(5), [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]]);
assert.deepStrictEqual(pascalTriangle(6)[5], [1, 5, 10, 10, 5, 1]);

assert.deepStrictEqual(getRow(0), [1]);
assert.deepStrictEqual(getRow(1), [1, 1]);
assert.deepStrictEqual(getRow(4), [1, 4, 6, 4, 1]);
assert.strictEqual(getRow(30)[15], 155117520); // C(30, 15)

// Properties: row n has n + 1 items, sums to 2^n and is symmetric.
for (let n = 0; n <= 40; n++) {
  const row = getRow(n);
  assert.strictEqual(row.length, n + 1);
  assert.strictEqual(
    row.reduce((a, b) => a + b, 0),
    2 ** n
  );
  assert.deepStrictEqual([...row].reverse(), row);
}

// Both functions agree, and rows are independent arrays.
const triangle = pascalTriangle(20);
triangle.forEach((row, i) => assert.deepStrictEqual(row, getRow(i)));
triangle[3][1] = 99;
assert.deepStrictEqual(triangle[4], [1, 4, 6, 4, 1]);

assert.throws(() => pascalTriangle(-1), RangeError);
assert.throws(() => getRow(2.5), RangeError);

console.log("7. all checks passed");
