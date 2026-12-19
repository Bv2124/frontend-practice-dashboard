/**
 * Implement deepClone(value) that is safe for circular references.
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function deepClone(value, seen = new WeakMap()) {
  // TODO: return primitives, null and functions as they are.
  // TODO: if `seen` already has value, return the stored clone (circular / shared references).
  // TODO: handle Date, RegExp, Map and Set.
  // TODO: create an empty array or object (keep the prototype), store it in `seen`, then clone the children.
}

// ---------- demo (do not change) ----------
function main() {
  const original = { name: "root", nested: { list: [1, { deep: true }] }, when: new Date(0), nothing: undefined };
  original.self = original;
  const copy = deepClone(original);

  console.log("1. is a different object (expect true):", copy !== original);
  console.log("2. nested is a different object (expect true):", copy?.nested !== original.nested);
  console.log("3. circular points to the clone (expect true):", copy?.self === copy);
  console.log("4. date copied (expect true):", copy?.when instanceof Date && copy.when !== original.when);
  console.log("5. undefined key kept (expect true):", "nothing" in (copy ?? {}));

  const m = deepClone(new Map([["k", { x: 1 }]]));
  console.log("6. map value cloned (expect 1):", m?.get("k")?.x);
}

try {
  main();
} catch (error) {
  console.log("Not working yet:", error.message);
}
