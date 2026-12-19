/**
 * Implement flattenObject(obj, separator). Read question.md for the rules.
 * The demo at the bottom prints results so you can check your work.
 */

function flattenObject(obj, separator = ".") {
  // TODO: walk the object recursively and carry the path so far (prefix).
  // TODO: arrays and plain objects with content are opened. Everything else is a leaf.
  // TODO: empty objects / arrays are kept as leaves. The input must not be modified.
}

// ---------- demo (do not change) ----------
function main() {
  const input = { a: 1, b: { c: 2, d: { e: 3 } }, list: [10, { x: 1 }], empty: {} };
  console.log("1. nested (expect a, b.c, b.d.e, list.0, list.1.x, empty):");
  console.log(flattenObject(input));
  console.log("2. other separator (expect { a_b: 1 }):", flattenObject({ a: { b: 1 } }, "_"));
  console.log("3. empty input (expect {}):", flattenObject({}));
  console.log("4. null and Date are leaves:", flattenObject({ n: null, d: new Date(0) }));
}

try {
  main();
} catch (error) {
  console.log("Not working yet:", error.message);
}
