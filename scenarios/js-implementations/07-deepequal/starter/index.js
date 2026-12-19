/**
 * Implement deepEqual(a, b). Read question.md for the rules.
 * The demo at the bottom prints results so you can check your work.
 */

function deepEqual(a, b, seen = new Map()) {
  // TODO: a === b is equal. NaN equals NaN.
  // TODO: if either is not an object (or is null), they are not equal.
  // TODO: compare the kind (array vs object, Date, RegExp, Map, Set, prototype).
  // TODO: compare keys and recurse on values. Use `seen` to survive circular references.
}

// ---------- demo (do not change) ----------
function main() {
  console.log("1. same shape, other key order (expect true):", deepEqual({ x: 1, y: [1, 2] }, { y: [1, 2], x: 1 }));
  console.log("2. different length (expect false):", deepEqual([1, 2, 3], [1, 2]));
  console.log("3. undefined value vs missing key (expect false):", deepEqual({ a: undefined }, {}));
  console.log("4. NaN (expect true):", deepEqual(NaN, NaN));
  console.log("5. Date (expect true):", deepEqual(new Date(5), new Date(5)));
  console.log("6. array vs object (expect false):", deepEqual([], {}));

  const a = { name: "a" };
  a.self = a;
  const b = { name: "a" };
  b.self = b;
  console.log("7. circular (expect true):", deepEqual(a, b));
}

try {
  main();
} catch (error) {
  console.log("Not working yet:", error.message);
}
