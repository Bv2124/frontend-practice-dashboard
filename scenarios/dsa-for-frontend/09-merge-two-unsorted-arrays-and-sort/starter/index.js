/**
 * Merge two unsorted arrays and sort
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function mergeAndSort(a, b) {
  // TODO: create a new array that contains all items of `a` and `b`.
  // TODO: sort it numerically (default sort() compares strings!).
  // TODO: return the new sorted array without changing `a` or `b`.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. mixed numbers:", JSON.stringify(mergeAndSort([3, 1], [2, 10])), "| expect", JSON.stringify([1, 2, 3, 10]));
console.log("2. string sort trap:", JSON.stringify(mergeAndSort([10, 9], [1])), "| expect", JSON.stringify([1, 9, 10]));
console.log("3. negatives:", JSON.stringify(mergeAndSort([-1, 5], [-10, 0])), "| expect", JSON.stringify([-10, -1, 0, 5]));
console.log("4. duplicates:", JSON.stringify(mergeAndSort([2, 2], [2])), "| expect", JSON.stringify([2, 2, 2]));
console.log("5. both empty:", JSON.stringify(mergeAndSort([], [])), "| expect", JSON.stringify([]));
console.log("6. one empty:", JSON.stringify(mergeAndSort([], [5, 3, 4])), "| expect", JSON.stringify([3, 4, 5]));
console.log("7. single elements:", JSON.stringify(mergeAndSort([2], [1])), "| expect", JSON.stringify([1, 2]));
console.log("8. big spread:", JSON.stringify(mergeAndSort([100, 25, 3], [1000, 4])), "| expect", JSON.stringify([3, 4, 25, 100, 1000]));
console.log("9. inputs not mutated:", JSON.stringify((() => { const a = [3, 1]; const b = [2]; mergeAndSort(a, b); return [a, b]; })()), "| expect", JSON.stringify([[3, 1], [2]]));
