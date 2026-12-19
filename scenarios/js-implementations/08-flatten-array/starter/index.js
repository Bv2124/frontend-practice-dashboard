/**
 * Implement flatten(arr, depth) and flattenDeep(arr). Do not use Array.prototype.flat.
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function flatten(arr, depth = 1) {
  // TODO: loop over arr. Arrays are opened while depth > 0 (recursion with depth - 1).
  // TODO: other items are pushed as they are. Holes in sparse arrays are skipped.
}

function flattenDeep(arr) {
  // TODO: no recursion. Use your own stack (an array), pop items and push the content of arrays back.
}

// ---------- demo (do not change) ----------
function main() {
  const nested = [1, [2, [3, [4]]]];
  console.log("1. depth 1 (expect [1,2,[3,[4]]]):", JSON.stringify(flatten(nested)));
  console.log("2. depth 2 (expect [1,2,3,[4]]):", JSON.stringify(flatten(nested, 2)));
  console.log("3. Infinity (expect [1,2,3,4]):", JSON.stringify(flatten(nested, Infinity)));
  console.log("4. depth 0 (expect a copy):", JSON.stringify(flatten([1, [2]], 0)));
  console.log("5. hole removed (expect [1,3]):", JSON.stringify(flatten([1, , 3])));
  console.log("6. flattenDeep (expect [1,2,3,4,5]):", JSON.stringify(flattenDeep([1, [2, [3, [4, [5]]]]])));
}

try {
  main();
} catch (error) {
  console.log("Not working yet:", error.message);
}
