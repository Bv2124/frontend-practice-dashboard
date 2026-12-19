// Implement get(object, path, defaultValue), then run and read the labelled output.

function get(object, path, defaultValue) {
  // TODO: turn a string path like "a.b[0].c" into ["a", "b", "0", "c"]
  // TODO: walk the keys, stop on null/undefined, return defaultValue when the result is undefined
  return undefined;
}

// ---- demo (do not change) ----
const obj = { a: { b: [{ c: 3 }, { c: 0 }] }, n: null, f: false };
console.log("1. string path:", get(obj, "a.b[0].c"));
console.log("2. array path:", get(obj, ["a", "b", 1, "c"]));
console.log("3. missing:", get(obj, "a.x.y", "none"));
console.log("4. null is a value:", get(obj, "n", "d"));
console.log("5. null object:", get(null, "a", 1));
