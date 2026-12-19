/**
 * WHAT:  binarySearch(sortedArray, target) returns an index, or -1.
 * WHY:   The most important search algorithm. Interviewers use it to check
 *        loop invariants, off by one care and complexity thinking.
 * HOW:
 *   1. Brute force: scan every item (linear search) -> O(n).
 *   2. Sorted data lets us look at the middle and drop half the range.
 *   3. Keep a window [low, high] and shrink it until the target is found.
 *   4. If the window becomes empty (low > high), the target is not there.
 * EDGE CASES: empty array, one element, target at either end, target missing,
 *             negatives, duplicates, very large arrays.
 * COMPLEXITY: O(log n) time, O(1) space.
 */
import assert from "node:assert";

function binarySearch(sortedArray, target) {
  // STEP 1: the window covers the whole array. Empty array -> high is -1.
  let low = 0;
  let high = sortedArray.length - 1;

  // STEP 2: `<=` because a window with one element (low === high) is still a candidate.
  // COMMON MISTAKE: `while (low < high)` misses the last remaining element.
  while (low <= high) {
    // STEP 3: pick the middle. low + (high - low) / 2 cannot overflow in other languages.
    const mid = low + Math.floor((high - low) / 2);
    const value = sortedArray[mid];

    if (value === target) {
      return mid; // found it
    }

    if (value < target) {
      // The target can only be to the right. Move PAST mid.
      // COMMON MISTAKE: `low = mid` can loop forever.
      low = mid + 1;
    } else {
      // The target can only be to the left.
      high = mid - 1;
    }
  }

  // STEP 4: window is empty, nothing matched.
  // INTERVIEW TIP: say "each step halves the window, so at most log2(n) steps".
  return -1;
}

// ---------- demo and checks ----------
const nums = [1, 3, 5, 7, 9];
console.log("1. find 7:", binarySearch(nums, 7));
console.log("2. find 1:", binarySearch(nums, 1));
console.log("3. find 9:", binarySearch(nums, 9));
console.log("4. find 4:", binarySearch(nums, 4));
console.log("5. empty array:", binarySearch([], 5));
console.log("6. negatives:", binarySearch([-10, -3, 0, 4], -3));

assert.strictEqual(binarySearch(nums, 7), 3);
assert.strictEqual(binarySearch(nums, 1), 0);
assert.strictEqual(binarySearch(nums, 9), 4);
assert.strictEqual(binarySearch(nums, 5), 2);
assert.strictEqual(binarySearch(nums, 4), -1);
assert.strictEqual(binarySearch(nums, 0), -1); // smaller than everything
assert.strictEqual(binarySearch(nums, 100), -1); // bigger than everything
assert.strictEqual(binarySearch([], 5), -1);
assert.strictEqual(binarySearch([5], 5), 0);
assert.strictEqual(binarySearch([5], 6), -1);
assert.strictEqual(binarySearch([2, 4], 4), 1);
assert.strictEqual(binarySearch([-10, -3, 0, 4], -3), 1);

// Duplicates: any matching index is fine, but it must really hold the target.
const dup = [1, 2, 2, 2, 3];
assert.strictEqual(dup[binarySearch(dup, 2)], 2);

// Large array: every element must be found at its own index (unique values).
const big = Array.from({ length: 100000 }, (_, i) => i * 2);
for (let i = 0; i < big.length; i += 997) {
  assert.strictEqual(binarySearch(big, big[i]), i);
}
assert.strictEqual(binarySearch(big, 1), -1); // odd numbers are not in the array
assert.strictEqual(binarySearch(big, big[big.length - 1]), big.length - 1);

// The input must not be changed.
assert.deepStrictEqual(nums, [1, 3, 5, 7, 9]);

console.log("7. all checks passed");
