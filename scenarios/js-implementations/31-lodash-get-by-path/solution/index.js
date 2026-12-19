/**
 * WHAT:  get(object, path, defaultValue) reads a nested property safely,
 *        like lodash `_.get`.
 * WHY:   Tests string parsing, safe traversal and the difference between
 *        "missing" (undefined) and "falsy" (0, null, false).
 * HOW:
 *   1. Normalise the path to an array of keys.
 *   2. Walk the keys; stop if the current value is null or undefined.
 *   3. Return defaultValue only when the final value is undefined.
 * EDGE CASES: array path, bracket indexes, null/undefined object, falsy values,
 *   out of range index, empty path.
 * COMPLEXITY: O(k) for k keys in the path.
 */
const assert = require("node:assert");

function toKeys(path) {
  // STEP 1: arrays are already keys. Strings: grab every run of characters that
  // is not a dot or a bracket, so "a.b[0].c" -> ["a", "b", "0", "c"].
  if (Array.isArray(path)) return path;
  return String(path).match(/[^.[\]]+/g) ?? [];
}

function get(object, path, defaultValue) {
  const keys = toKeys(path);

  // STEP 2: walk down. Analogy: following directions floor, room, drawer.
  let current = object;
  for (const key of keys) {
    // Stop before reading a property of null or undefined (that would throw).
    if (current === null || current === undefined) return defaultValue;
    current = current[key];
  }

  // STEP 3: use the default only for undefined.
  // COMMON MISTAKE: `current || defaultValue` replaces 0, "" and false.
  // INTERVIEW TIP: `??` would also replace null. lodash keeps a real null, so we
  // compare with undefined explicitly.
  return current === undefined ? defaultValue : current;
}

// ---- demo and checks ----
const obj = { a: { b: [{ c: 3 }, { c: 0 }] }, n: null, f: false, s: "" };

assert.strictEqual(get(obj, "a.b[0].c"), 3);
console.log("1. string path:", get(obj, "a.b[0].c"));

assert.strictEqual(get(obj, ["a", "b", 1, "c"]), 0);
console.log("2. array path (falsy 0 kept):", get(obj, ["a", "b", 1, "c"]));

assert.strictEqual(get(obj, "a.x.y", "none"), "none");
console.log("3. missing:", get(obj, "a.x.y", "none"));

assert.strictEqual(get(obj, "n", "d"), null);
assert.strictEqual(get(obj, "f", "d"), false);
assert.strictEqual(get(obj, "s", "d"), "");
console.log("4. null, false, empty string are values:", get(obj, "n", "d"), get(obj, "f", "d"), JSON.stringify(get(obj, "s", "d")));

assert.strictEqual(get(null, "a", 1), 1);
assert.strictEqual(get(undefined, "a.b", 2), 2);
console.log("5. null object:", get(null, "a", 1));

assert.strictEqual(get(obj, "a.b[5].c", "?"), "?");
console.log("6. index out of range:", get(obj, "a.b[5].c", "?"));

assert.strictEqual(get([[1, 2], [3]], "[1][0]"), 3);
assert.strictEqual(get(obj, "a.missing"), undefined);
console.log("7. nested arrays and no default:", get([[1, 2], [3]], "[1][0]"), get(obj, "a.missing"));
