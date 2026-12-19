/**
 * Remove duplicates
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function removeDuplicates(arr) {
  // TODO: return a new array with each value once (first occurrence, same order).
  // Hint: a Set remembers unique values in insertion order.
  return undefined;
}

function removeDuplicatesSorted(nums) {
  // TODO: keep a write index `k` (start at 0).
  // TODO: copy a value to nums[k] only when it differs from the last written one.
  // TODO: return k (the number of unique values at the start of the array).
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. set version:", JSON.stringify(removeDuplicates([1, 2, 2, 3, 1])), "| expect", JSON.stringify([1, 2, 3]));
console.log("2. types matter:", JSON.stringify(removeDuplicates([1, "1", 1])), "| expect", JSON.stringify([1, "1"]));
console.log("3. empty array:", JSON.stringify(removeDuplicates([])), "| expect", JSON.stringify([]));
console.log("4. no duplicates:", JSON.stringify(removeDuplicates([3, 2, 1])), "| expect", JSON.stringify([3, 2, 1]));
console.log("5. all equal:", JSON.stringify(removeDuplicates([7, 7, 7])), "| expect", JSON.stringify([7]));
console.log("6. NaN counts as equal:", JSON.stringify(removeDuplicates([NaN, NaN, 1])), "| expect", JSON.stringify([NaN, 1]));
console.log("7. input not mutated:", JSON.stringify((() => { const a = [1, 1, 2]; removeDuplicates(a); return a; })()), "| expect", JSON.stringify([1, 1, 2]));
console.log("8. sorted: returned length:", JSON.stringify(removeDuplicatesSorted([0, 0, 1, 1, 1, 2, 2, 3])), "| expect", JSON.stringify(4));
console.log("9. sorted: unique prefix:", JSON.stringify((() => { const a = [0, 0, 1, 1, 1, 2, 2, 3]; const k = removeDuplicatesSorted(a); return a.slice(0, k); })()), "| expect", JSON.stringify([0, 1, 2, 3]));
console.log("10. sorted: two equal:", JSON.stringify(removeDuplicatesSorted([1, 1])), "| expect", JSON.stringify(1));
console.log("11. sorted: empty:", JSON.stringify(removeDuplicatesSorted([])), "| expect", JSON.stringify(0));
console.log("12. sorted: single:", JSON.stringify(removeDuplicatesSorted([5])), "| expect", JSON.stringify(1));
