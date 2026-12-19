/**
 * Implement firstOccurrence, lastOccurrence and countOccurrences with binary search.
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function firstOccurrence(sortedArray, target) {
  // TODO: normal binary search, but when you find the target store mid in `result`
  // TODO: and keep searching the LEFT half (high = mid - 1).
  return undefined;
}

function lastOccurrence(sortedArray, target) {
  // TODO: mirror image: store mid and keep searching the RIGHT half (low = mid + 1).
  return undefined;
}

function countOccurrences(sortedArray, target) {
  // TODO: use firstOccurrence and lastOccurrence. Remember the "missing" case.
  return undefined;
}

// ---------- demo (do not change) ----------
const arr = [1, 2, 2, 2, 3];
console.log("1. first of 2 (expect 1):", firstOccurrence(arr, 2));
console.log("2. last of 2 (expect 3):", lastOccurrence(arr, 2));
console.log("3. count of 2 (expect 3):", countOccurrences(arr, 2));
console.log("4. all same (expect 0):", firstOccurrence([5, 5, 5, 5], 5));
console.log("5. missing (expect -1):", firstOccurrence([1, 3, 5], 4));
console.log("6. empty (expect -1):", firstOccurrence([], 1));
console.log("7. count missing (expect 0):", countOccurrences([1, 3, 5], 4));
