/**
 * WHAT:  deepEqual(a, b) compares two values by structure and content.
 * WHY:   Tests recursion, equality rules (NaN, null, typeof), built in types and cycles.
 * HOW:
 *   1. Cheap checks first: strict equality and NaN.
 *   2. Both must be objects of the same kind (array vs object, same prototype).
 *   3. Compare built ins by value (Date, RegExp, Map, Set).
 *   4. Compare own keys and recurse. `seen` remembers pairs in progress (cycles).
 * EDGE CASES: NaN, null, undefined vs missing key, [] vs {}, Date, Map, Set, cycles.
 * COMPLEXITY: O(n) over all nodes, Set of objects is O(n^2).
 */
import assert from "node:assert";

function deepEqual(a, b, seen = new Map()) {
  // STEP 1: same value or same reference. NaN is the only value not equal to itself.
  if (a === b) return true;
  if (Number.isNaN(a) && Number.isNaN(b)) return true;

  // STEP 2: past this point both must be real objects.
  // COMMON MISTAKE: typeof null === "object", so test null explicitly.
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;

  // STEP 3: same kind? An array is not an object, a class instance is not a plain object.
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;

  // STEP 4: cycles. If this pair is already being compared, do not go in again.
  if (seen.get(a) === b) return true;
  seen.set(a, b);

  // STEP 5: built in types compare by value.
  if (a instanceof Date) return a.getTime() === b.getTime();
  if (a instanceof RegExp) return a.source === b.source && a.flags === b.flags;

  if (a instanceof Map) {
    if (a.size !== b.size) return false;
    for (const [key, value] of a) {
      if (!b.has(key) || !deepEqual(value, b.get(key), seen)) return false;
    }
    return true;
  }

  if (a instanceof Set) {
    if (a.size !== b.size) return false;
    // Each member of `a` must match a DIFFERENT member of `b`. Order does not matter.
    const unmatched = [...b];
    for (const item of a) {
      const index = unmatched.findIndex((other) => deepEqual(item, other, seen));
      if (index === -1) return false;
      unmatched.splice(index, 1);
    }
    return true;
  }

  // STEP 6: arrays and plain objects, key by key.
  const keysA = Reflect.ownKeys(a);
  const keysB = Reflect.ownKeys(b);
  if (keysA.length !== keysB.length) return false;
  // INTERVIEW TIP: checking hasOwn separates `{a: undefined}` from `{b: 1}`.
  return keysA.every((key) => Object.hasOwn(b, key) && deepEqual(a[key], b[key], seen));
}

// ---------- checks (throw if the implementation is wrong) ----------
function main() {
  const cases = [
    ["1. same shape, other key order", { x: 1, y: [1, 2] }, { y: [1, 2], x: 1 }, true],
    ["2. different length", [1, 2, 3], [1, 2], false],
    ["3. undefined value vs missing key", { a: undefined }, {}, false],
    ["4. NaN equals NaN", NaN, NaN, true],
    ["5. Date by time", new Date(5), new Date(5), true],
    ["6. different Date", new Date(5), new Date(6), false],
    ["7. array vs object", [], {}, false],
    ["8. null vs object", null, {}, false],
    ["9. null vs null", null, null, true],
    ["10. nested difference", { a: { b: { c: 1 } } }, { a: { b: { c: 2 } } }, false],
    ["11. 1 vs '1' (no coercion)", 1, "1", false],
    ["12. RegExp", /a+/g, /a+/g, true],
    ["13. RegExp flags", /a+/g, /a+/i, false],
    ["14. Map equal", new Map([["k", { n: 1 }]]), new Map([["k", { n: 1 }]]), true],
    ["15. Map different value", new Map([["k", 1]]), new Map([["k", 2]]), false],
    ["16. Set any order", new Set([1, { a: 1 }]), new Set([{ a: 1 }, 1]), true],
    ["17. Set different size", new Set([1]), new Set([1, 2]), false],
    ["18. different prototype", new (class A {})(), new (class B {})(), false],
  ];

  for (const [label, a, b, expected] of cases) {
    const result = deepEqual(a, b);
    console.log(`${label}:`, result);
    assert.strictEqual(result, expected, label);
  }

  // Symmetry: deepEqual(a, b) must equal deepEqual(b, a).
  assert.strictEqual(deepEqual({ a: 1 }, { a: 1, b: 2 }), false);
  assert.strictEqual(deepEqual({ a: 1, b: 2 }, { a: 1 }), false);

  // Circular references.
  const a = { name: "a", list: [] };
  a.self = a;
  a.list.push(a);
  const b = { name: "a", list: [] };
  b.self = b;
  b.list.push(b);
  console.log("19. circular, same shape:", deepEqual(a, b));
  assert.strictEqual(deepEqual(a, b), true);
  b.name = "other";
  console.log("20. circular, different name:", deepEqual(a, b));
  assert.strictEqual(deepEqual(a, b), false);
}

main();
console.log("All deepEqual checks passed");
