/**
 * WHAT:  chunk(array, size) splits an array into groups of `size`.
 * WHY:   Warm up for pagination and batching questions. Tests loop stepping,
 *        slice behaviour and input validation.
 * HOW:
 *   1. Validate size (positive integer).
 *   2. Step an index by `size`.
 *   3. Push array.slice(i, i + size); slice clips at the array end.
 * EDGE CASES: empty array, size larger than length, size 0 or negative or 1.5,
 *   input must not change.
 * COMPLEXITY: O(n) time and space.
 */
const assert = require("node:assert");

function chunk(array, size = 1) {
  // STEP 1: guard. COMMON MISTAKE: size 0 means `i += 0`, an infinite loop.
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError("size must be a positive integer");
  }

  const result = [];
  // STEP 2: jump forward `size` items at a time.
  for (let i = 0; i < array.length; i += size) {
    // STEP 3: slice copies, never mutates, and stops safely at the end.
    // INTERVIEW TIP: say "the last chunk is shorter because slice clips".
    result.push(array.slice(i, i + size));
  }
  return result;
}

// ---- demo and checks ----
assert.deepStrictEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
console.log("1. uneven:", JSON.stringify(chunk([1, 2, 3, 4, 5], 2)));

assert.deepStrictEqual(chunk([1, 2, 3], 3), [[1, 2, 3]]);
console.log("2. exact:", JSON.stringify(chunk([1, 2, 3], 3)));

assert.deepStrictEqual(chunk([1, 2, 3], 10), [[1, 2, 3]]);
console.log("3. size bigger than array:", JSON.stringify(chunk([1, 2, 3], 10)));

assert.deepStrictEqual(chunk([], 2), []);
console.log("4. empty:", JSON.stringify(chunk([], 2)));

assert.deepStrictEqual(chunk([1, 2, 3]), [[1], [2], [3]]);
console.log("5. default size:", JSON.stringify(chunk([1, 2, 3])));

for (const bad of [0, -1, 1.5, NaN]) {
  assert.throws(() => chunk([1, 2], bad), RangeError);
}
console.log("6. invalid sizes throw: RangeError");

// the input is not modified and chunks are new arrays
const input = [1, 2, 3, 4];
const out = chunk(input, 2);
out[0].push(99);
assert.deepStrictEqual(input, [1, 2, 3, 4]);
console.log("7. input untouched:", JSON.stringify(input));
