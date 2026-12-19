/**
 * WHAT:  myMap, myFilter and myReduce on Array.prototype (polyfills for map, filter, reduce).
 * WHY:   Tests loops, callbacks, `this`, sparse arrays and the reduce initial value rule.
 * HOW:
 *   1. Use a normal function so `this` is the array. Validate the callback.
 *   2. Loop by index over the ORIGINAL length. Skip holes with `i in array`.
 *   3. map writes to the same index, filter pushes passing items, reduce carries an accumulator.
 * EDGE CASES: holes, thisArg, empty array with / without initial value, undefined initial value.
 * COMPLEXITY: O(n) time. O(n) extra space for map / filter, O(1) for reduce.
 */
import assert from "node:assert";

function assertCallback(callback) {
  if (typeof callback !== "function") {
    throw new TypeError(`${String(callback)} is not a function`);
  }
}

// COMMON MISTAKE: an arrow function here would make `this` the module, not the array.
Array.prototype.myMap = function (callback, thisArg) {
  assertCallback(callback);
  const length = this.length; // STEP 1: read the length once
  const result = new Array(length); // keeps holes as holes
  for (let i = 0; i < length; i++) {
    // STEP 2: `in` is false for holes, true for a real `undefined`.
    if (i in this) result[i] = callback.call(thisArg, this[i], i, this);
  }
  return result;
};

Array.prototype.myFilter = function (callback, thisArg) {
  assertCallback(callback);
  const length = this.length;
  const result = [];
  for (let i = 0; i < length; i++) {
    if (i in this && callback.call(thisArg, this[i], i, this)) result.push(this[i]);
  }
  return result;
};

Array.prototype.myReduce = function (callback, ...rest) {
  assertCallback(callback);
  const length = this.length;
  let index = 0;
  let accumulator;

  // STEP 3: was an initial value passed? Count arguments, because `undefined` can be a valid start.
  // INTERVIEW TIP: this is the detail interviewers look for in reduce.
  if (rest.length > 0) {
    accumulator = rest[0];
  } else {
    // No initial value: the first EXISTING element is the start.
    while (index < length && !(index in this)) index++;
    if (index >= length) throw new TypeError("Reduce of empty array with no initial value");
    accumulator = this[index];
    index++;
  }

  // STEP 4: fold the remaining items.
  for (; index < length; index++) {
    if (index in this) accumulator = callback(accumulator, this[index], index, this);
  }
  return accumulator;
};

// ---------- checks (throw if the implementation is wrong) ----------
function main() {
  const numbers = [1, 2, 3, 4];

  console.log("1. myMap:", numbers.myMap((n) => n * 2));
  assert.deepStrictEqual(numbers.myMap((n) => n * 2), [2, 4, 6, 8]);
  console.log("2. myFilter:", numbers.myFilter((n) => n % 2 === 0));
  assert.deepStrictEqual(numbers.myFilter((n) => n % 2 === 0), [2, 4]);
  console.log("3. myReduce with initial:", numbers.myReduce((sum, n) => sum + n, 0));
  assert.strictEqual(numbers.myReduce((sum, n) => sum + n, 0), 10);
  console.log("4. myReduce without initial:", numbers.myReduce((sum, n) => sum + n));
  assert.strictEqual(numbers.myReduce((sum, n) => sum + n), 10);

  // The callback receives (value, index, array).
  const args = [];
  ["a", "b"].myMap((value, index, array) => args.push([value, index, array.length]));
  console.log("5. callback arguments:", JSON.stringify(args));
  assert.deepStrictEqual(args, [["a", 0, 2], ["b", 1, 2]]);

  // thisArg.
  const ctx = { factor: 10 };
  assert.deepStrictEqual([1, 2].myMap(function (n) { return n * this.factor; }, ctx), [10, 20]);
  assert.deepStrictEqual([1, 2, 3].myFilter(function (n) { return n > this.min; }, { min: 1 }), [2, 3]);

  // Empty array, with and without an initial value.
  assert.throws(() => [].myReduce((a, b) => a + b), TypeError);
  assert.strictEqual([].myReduce((a, b) => a + b, 10), 10);
  assert.strictEqual([5].myReduce((a, b) => a + b), 5, "single item, no callback call");
  console.log("6. empty reduce throws, initial value returned: true");

  // `undefined` as an initial value is still an initial value.
  const seen = [];
  [1, 2].myReduce((acc, n) => { seen.push(acc); return n; }, undefined);
  assert.deepStrictEqual(seen, [undefined, 1]);

  // Sparse arrays: holes are skipped and map keeps them.
  const sparse = [1, , 3];
  const mapped = sparse.myMap((n) => n * 2);
  console.log("7. sparse map keeps the hole:", 1 in mapped, mapped.length);
  assert.strictEqual(1 in mapped, false);
  assert.strictEqual(mapped.length, 3);
  assert.deepStrictEqual(sparse.myFilter(() => true), [1, 3]);
  assert.strictEqual(sparse.myReduce((a, b) => a + b), 4);

  // Invalid callbacks.
  assert.throws(() => [1].myMap("nope"), TypeError);
  assert.throws(() => [1].myFilter(), TypeError);
  assert.throws(() => [1].myReduce(null, 0), TypeError);

  // The original length is used: pushing during the loop does not extend it.
  const growing = [1, 2];
  let visits = 0;
  growing.myMap((n) => { visits++; growing.push(n); });
  assert.strictEqual(visits, 2);

  // Same results as the native methods.
  const data = [3, 1, 4, 1, 5, 9, 2, 6];
  assert.deepStrictEqual(data.myMap((n, i) => n + i), data.map((n, i) => n + i));
  assert.deepStrictEqual(data.myFilter((n, i) => n > i), data.filter((n, i) => n > i));
  assert.strictEqual(data.myReduce((a, n, i) => a + n * i, 0), data.reduce((a, n, i) => a + n * i, 0));
  console.log("8. same as native on a sample array: true");

  // reduce can build other shapes, for example a frequency map.
  const counts = ["a", "b", "a"].myReduce((acc, key) => ({ ...acc, [key]: (acc[key] || 0) + 1 }), {});
  assert.deepStrictEqual(counts, { a: 2, b: 1 });
}

main();
console.log("All map / filter / reduce checks passed");
