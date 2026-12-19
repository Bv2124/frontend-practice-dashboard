/**
 * Implement binarySearch(sortedArray, target): return the index or -1.
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function binarySearch(sortedArray, target) {
  // TODO: set low = 0 and high = sortedArray.length - 1.
  // TODO: while low <= high, look at the middle element.
  // TODO: found -> return mid. Too small -> low = mid + 1. Too big -> high = mid - 1.
  return undefined;
}

// ---------- demo (do not change) ----------
const nums = [1, 3, 5, 7, 9];
console.log("1. find 7 (expect 3):", binarySearch(nums, 7));
console.log("2. find 1 (expect 0):", binarySearch(nums, 1));
console.log("3. find 9 (expect 4):", binarySearch(nums, 9));
console.log("4. find 4 (expect -1):", binarySearch(nums, 4));
console.log("5. empty array (expect -1):", binarySearch([], 5));
console.log("6. negatives (expect 1):", binarySearch([-10, -3, 0, 4], -3));
