/**
 * Implement flatten(arr, depth) and flattenIterative(arr) without Array.prototype.flat.
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function flatten(arr, depth = Infinity) {
  // TODO: create a result array.
  // TODO: for each item: if Array.isArray(item) and depth > 0, flatten it with depth - 1.
  // TODO: otherwise push the item as it is.
  return undefined;
}

function flattenIterative(arr) {
  // TODO: use an explicit stack instead of recursion.
  // TODO: pop an item; if it is an array push its children back. Items come out right to left, so reverse the result at the end.
  return undefined;
}

// ---------- demo (do not change) ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show("1. deep (expect [1,2,3,4]):", flatten([1, [2, [3, [4]]]]));
show("2. depth 1 (expect [1,2,[3,[4]]]):", flatten([1, [2, [3, [4]]]], 1));
show("3. empty (expect []):", flatten([]));
show("4. only empty arrays (expect []):", flatten([[], [[]]]));
show("5. keeps null and objects:", flatten([1, null, [{ a: 1 }, "a"]]));
show("6. iterative (expect [1,2,3,4,5]):", flattenIterative([1, [2, [3, [4]], 5]]));
