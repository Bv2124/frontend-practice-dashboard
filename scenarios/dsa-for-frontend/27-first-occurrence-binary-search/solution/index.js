/**
 * WHAT:  firstOccurrence, lastOccurrence and countOccurrences on a sorted array
 *        that may contain duplicates, all in O(log n).
 * WHY:   Checks that you understand binary search deeply (not just the textbook
 *        "find any match") and can adjust the loop invariant.
 * HOW:
 *   1. Brute force: scan from the left until the first match -> O(n).
 *   2. Use binary search, but on a match store mid and keep shrinking the window
 *      toward the side we care about (left for first, right for last).
 *   3. When the window is empty, the stored value is the answer (or -1).
 *   4. count = last - first + 1 (0 when the value is missing).
 * EDGE CASES: empty array, all equal values, target at the ends, missing target.
 * COMPLEXITY: O(log n) time, O(1) space for each function.
 */
import assert from "node:assert";

function firstOccurrence(sortedArray, target) {
  let low = 0;
  let high = sortedArray.length - 1;

  // STEP 1: `result` remembers the best match so far. -1 means "none yet".
  let result = -1;

  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);

    if (sortedArray[mid] === target) {
      // STEP 2: a match, but an earlier one may exist. Save it and go LEFT.
      // COMMON MISTAKE: returning mid here gives "any" match, not the first.
      result = mid;
      high = mid - 1;
    } else if (sortedArray[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return result;
}

function lastOccurrence(sortedArray, target) {
  let low = 0;
  let high = sortedArray.length - 1;
  let result = -1;

  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);

    if (sortedArray[mid] === target) {
      // STEP 3: mirror image. Save it and go RIGHT for a later match.
      result = mid;
      low = mid + 1;
    } else if (sortedArray[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return result;
}

function countOccurrences(sortedArray, target) {
  // STEP 4: two O(log n) searches give the count without visiting duplicates.
  const first = firstOccurrence(sortedArray, target);
  if (first === -1) return 0;

  // INTERVIEW TIP: it is "+ 1" because both ends are included.
  return lastOccurrence(sortedArray, target) - first + 1;
}

// ---------- demo and checks ----------
const arr = [1, 2, 2, 2, 3];
console.log("1. first of 2:", firstOccurrence(arr, 2));
console.log("2. last of 2:", lastOccurrence(arr, 2));
console.log("3. count of 2:", countOccurrences(arr, 2));
console.log("4. all same:", firstOccurrence([5, 5, 5, 5], 5));
console.log("5. missing:", firstOccurrence([1, 3, 5], 4));
console.log("6. empty:", firstOccurrence([], 1));
console.log("7. count missing:", countOccurrences([1, 3, 5], 4));

assert.strictEqual(firstOccurrence(arr, 2), 1);
assert.strictEqual(lastOccurrence(arr, 2), 3);
assert.strictEqual(countOccurrences(arr, 2), 3);
assert.strictEqual(firstOccurrence(arr, 1), 0);
assert.strictEqual(lastOccurrence(arr, 3), 4);
assert.strictEqual(firstOccurrence([5, 5, 5, 5], 5), 0);
assert.strictEqual(lastOccurrence([5, 5, 5, 5], 5), 3);
assert.strictEqual(countOccurrences([5, 5, 5, 5], 5), 4);
assert.strictEqual(firstOccurrence([1, 3, 5], 4), -1);
assert.strictEqual(lastOccurrence([1, 3, 5], 4), -1);
assert.strictEqual(firstOccurrence([], 1), -1);
assert.strictEqual(lastOccurrence([], 1), -1);
assert.strictEqual(countOccurrences([], 1), 0);
assert.strictEqual(countOccurrences([1, 3, 5], 4), 0);
assert.strictEqual(firstOccurrence([7], 7), 0);
assert.strictEqual(countOccurrences([7], 7), 1);
assert.strictEqual(firstOccurrence([-3, -3, -1, 0, 0], -3), 0);
assert.strictEqual(lastOccurrence([-3, -3, -1, 0, 0], 0), 4);

// Compare with the slow, obviously correct answer on many generated arrays.
let seed = 12345;
const random = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
for (let round = 0; round < 200; round++) {
  const length = Math.floor(random() * 30);
  const data = Array.from({ length }, () => Math.floor(random() * 10)).sort((a, b) => a - b);
  for (let target = -1; target <= 10; target++) {
    assert.strictEqual(firstOccurrence(data, target), data.indexOf(target));
    assert.strictEqual(lastOccurrence(data, target), data.lastIndexOf(target));
    assert.strictEqual(countOccurrences(data, target), data.filter((x) => x === target).length);
  }
}

// Large array with a huge block of duplicates.
const big = [...Array(50000).fill(1), ...Array(100000).fill(2), ...Array(50000).fill(3)];
assert.strictEqual(firstOccurrence(big, 2), 50000);
assert.strictEqual(lastOccurrence(big, 2), 149999);
assert.strictEqual(countOccurrences(big, 2), 100000);

console.log("8. all checks passed");
