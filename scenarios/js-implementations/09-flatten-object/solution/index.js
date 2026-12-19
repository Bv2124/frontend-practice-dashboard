/**
 * WHAT:  flattenObject(obj, separator) turns nested keys into path keys: { a: { b: 1 } } -> { "a.b": 1 }.
 * WHY:   Tests recursion, type checks (null, Date, arrays) and API decisions (empty objects).
 * HOW:
 *   1. Walk the object and carry the path so far (`prefix`).
 *   2. Arrays and non empty plain objects are opened.
 *   3. Everything else is a leaf and is written at its full path.
 *   4. All results go into ONE shared output object.
 * EDGE CASES: null, Date, empty {} and [], custom separator, input not modified.
 * COMPLEXITY: O(n) time and space, n = number of nodes.
 */
import assert from "node:assert";

function isPlainObject(value) {
  if (value === null || typeof value !== "object") return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function flattenObject(obj, separator = ".") {
  const result = {};

  function walk(value, prefix) {
    // STEP 1: can we open this value? Only arrays and plain objects.
    // COMMON MISTAKE: `typeof null === "object"`, and a Date has no own keys. Both are leaves.
    const canOpen = Array.isArray(value) || isPlainObject(value);
    const keys = canOpen ? Object.keys(value) : [];

    // STEP 2: leaves (and empty containers) are written at the current path.
    if (!canOpen || keys.length === 0) {
      if (prefix !== "") result[prefix] = value;
      return;
    }

    // STEP 3: go deeper. Join the path: "b" + "." + "c".
    for (const key of keys) {
      walk(value[key], prefix === "" ? key : `${prefix}${separator}${key}`);
    }
  }

  walk(obj, "");
  return result;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: say out loud how you treat empty objects, then test that rule.
function main() {
  const input = { a: 1, b: { c: 2, d: { e: 3 } }, list: [10, { x: 1 }], empty: {} };
  const snapshot = JSON.stringify(input);
  const flat = flattenObject(input);

  console.log("1. nested:", JSON.stringify(flat));
  assert.deepStrictEqual(flat, {
    a: 1,
    "b.c": 2,
    "b.d.e": 3,
    "list.0": 10,
    "list.1.x": 1,
    empty: {},
  });

  console.log("2. input not modified:", JSON.stringify(input) === snapshot);
  assert.strictEqual(JSON.stringify(input), snapshot);

  console.log("3. other separator:", JSON.stringify(flattenObject({ a: { b: 1 } }, "_")));
  assert.deepStrictEqual(flattenObject({ a: { b: 1 } }, "_"), { a_b: 1 });

  console.log("4. empty input:", JSON.stringify(flattenObject({})));
  assert.deepStrictEqual(flattenObject({}), {});

  const date = new Date(0);
  const leaves = flattenObject({ n: null, u: undefined, d: date, f: 5, s: "x", ok: false });
  console.log("5. leaves kept:", Object.keys(leaves).join(","));
  assert.deepStrictEqual(Object.keys(leaves), ["n", "u", "d", "f", "s", "ok"]);
  assert.strictEqual(leaves.d, date);
  assert.strictEqual(leaves.n, null);

  const arrays = flattenObject({ matrix: [[1, 2], [3]], none: [] });
  console.log("6. arrays:", JSON.stringify(arrays));
  assert.deepStrictEqual(arrays, { "matrix.0.0": 1, "matrix.0.1": 2, "matrix.1.0": 3, none: [] });

  // A top level array also works.
  assert.deepStrictEqual(flattenObject([{ a: 1 }, 2]), { "0.a": 1, 1: 2 });
}

main();
console.log("All flatten object checks passed");
