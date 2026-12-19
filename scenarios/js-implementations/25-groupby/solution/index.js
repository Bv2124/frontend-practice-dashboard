/**
 * WHAT:  groupBy(array, iteratee) buckets items by the key the iteratee returns.
 * WHY:   A daily data shaping task. Interviewers check one-pass thinking,
 *        lazy bucket creation and awareness of prototype key clashes.
 * HOW:
 *   1. Turn a string iteratee into a property getter.
 *   2. Loop once. Compute the key for each item.
 *   3. Create the bucket if missing, then push the item.
 * EDGE CASES: empty array, string shortcut, keys like "constructor" or "__proto__",
 *   input array must not change.
 * COMPLEXITY: O(n) time, O(n) space.
 */
const assert = require("node:assert");

function groupBy(array, iteratee) {
  // STEP 1: normalise the iteratee. A string means "read this property".
  const getKey = typeof iteratee === "function" ? iteratee : (item) => item[iteratee];

  // STEP 2: a null prototype object has NO inherited keys.
  // COMMON MISTAKE: with `{}` the key "constructor" already exists (it is a function)
  // and push() would crash.
  const result = Object.create(null);

  // STEP 3: one pass. Analogy: sorting laundry into piles.
  array.forEach((item, index) => {
    const key = getKey(item, index);
    if (!(key in result)) result[key] = [];
    result[key].push(item);
  });
  return result;
}

// Helper so assert.deepStrictEqual can compare with a normal object.
const plain = (obj) => ({ ...obj });

// ---- demo and checks ----
const byFloor = groupBy([6.1, 4.2, 6.3], Math.floor);
assert.deepStrictEqual(plain(byFloor), { 4: [4.2], 6: [6.1, 6.3] });
console.log("1. floor:", JSON.stringify(byFloor));

const byLength = groupBy(["one", "two", "three"], (s) => s.length);
assert.deepStrictEqual(plain(byLength), { 3: ["one", "two"], 5: ["three"] });
console.log("2. length:", JSON.stringify(byLength));

const rows = [{ t: "a" }, { t: "b" }, { t: "a" }];
const byProp = groupBy(rows, "t");
assert.deepStrictEqual(plain(byProp), { a: [rows[0], rows[2]], b: [rows[1]] });
console.log("3. property:", JSON.stringify(byProp));

assert.deepStrictEqual(plain(groupBy([], (x) => x)), {});
console.log("4. empty:", JSON.stringify(groupBy([], (x) => x)));

// INTERVIEW TIP: mention keys that clash with Object.prototype.
const tricky = groupBy(["constructor", "toString", "constructor"], (s) => s);
assert.deepStrictEqual(plain(tricky), { constructor: ["constructor", "constructor"], toString: ["toString"] });
console.log("5. keys like constructor work:", JSON.stringify(tricky));

// iteratee receives the index, input is not mutated
const input = ["a", "b", "c", "d"];
const copy = [...input];
const byParity = groupBy(input, (_, i) => (i % 2 === 0 ? "even" : "odd"));
assert.deepStrictEqual(plain(byParity), { even: ["a", "c"], odd: ["b", "d"] });
assert.deepStrictEqual(input, copy);
console.log("6. index and no mutation:", JSON.stringify(byParity));
