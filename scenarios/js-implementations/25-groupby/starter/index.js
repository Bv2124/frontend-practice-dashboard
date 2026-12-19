// Implement groupBy(array, iteratee), then run and read the labelled output.

function groupBy(array, iteratee) {
  // TODO: accept a function or a property name string
  // TODO: build an object of key -> array of items, in one pass
  return undefined;
}

// ---- demo (do not change) ----
console.log("1. floor:", JSON.stringify(groupBy([6.1, 4.2, 6.3], Math.floor)));
console.log("2. length:", JSON.stringify(groupBy(["one", "two", "three"], (s) => s.length)));
console.log("3. property:", JSON.stringify(groupBy([{ t: "a" }, { t: "b" }, { t: "a" }], "t")));
console.log("4. empty:", JSON.stringify(groupBy([], (x) => x)));
