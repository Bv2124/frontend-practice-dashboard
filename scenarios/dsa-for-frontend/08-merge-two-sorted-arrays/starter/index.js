/**
 * Merge two sorted arrays
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function mergeSorted(a, b) {
  // TODO: use two pointers i (for a) and j (for b) and a result array.
  // TODO: while both have items, push the smaller one and move that pointer.
  // TODO: after the loop, push the remaining items of a or b.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. interleaved:", JSON.stringify(mergeSorted([1, 3, 5], [2, 4, 6])), "| expect", JSON.stringify([1, 2, 3, 4, 5, 6]));
console.log("2. b is all larger:", JSON.stringify(mergeSorted([1, 2, 3], [4, 5])), "| expect", JSON.stringify([1, 2, 3, 4, 5]));
console.log("3. b is all smaller:", JSON.stringify(mergeSorted([4, 5], [1, 2, 3])), "| expect", JSON.stringify([1, 2, 3, 4, 5]));
console.log("4. a empty:", JSON.stringify(mergeSorted([], [1])), "| expect", JSON.stringify([1]));
console.log("5. b empty:", JSON.stringify(mergeSorted([1], [])), "| expect", JSON.stringify([1]));
console.log("6. both empty:", JSON.stringify(mergeSorted([], [])), "| expect", JSON.stringify([]));
console.log("7. duplicates:", JSON.stringify(mergeSorted([1, 1], [1])), "| expect", JSON.stringify([1, 1, 1]));
console.log("8. negatives:", JSON.stringify(mergeSorted([-5, -1], [-3, 0])), "| expect", JSON.stringify([-5, -3, -1, 0]));
console.log("9. two digit numbers:", JSON.stringify(mergeSorted([9, 100], [10, 20])), "| expect", JSON.stringify([9, 10, 20, 100]));
console.log("10. inputs not mutated:", JSON.stringify((() => { const a = [1, 3]; const b = [2]; mergeSorted(a, b); return [a, b]; })()), "| expect", JSON.stringify([[1, 3], [2]]));
