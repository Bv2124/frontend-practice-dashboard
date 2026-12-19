// Implement unique and uniqueBy, then run and read the labelled output.

function unique(array) {
  // TODO: remove duplicates, keep the first occurrence and the order
  return undefined;
}

function uniqueBy(array, keyFn) {
  // TODO: same idea, but compare keyFn(item) instead of the item
  return undefined;
}

// ---- demo (do not change) ----
console.log("1. numbers:", JSON.stringify(unique([1, 2, 2, 3, 1])));
console.log("2. strings:", JSON.stringify(unique(["a", "A", "a"])));
console.log("3. NaN and zero:", String(unique([NaN, NaN, 0, -0])));
console.log("4. types:", JSON.stringify(unique([1, "1"])));
const people = [{ id: 1, n: "x" }, { id: 1, n: "y" }, { id: 2, n: "z" }];
console.log("5. by id:", JSON.stringify(uniqueBy(people, (p) => p.id)));
