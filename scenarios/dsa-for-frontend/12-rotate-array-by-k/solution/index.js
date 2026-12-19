/**
 * WHAT:  rotate(nums, k) rotates the array right by k positions, in place.
 * WHY:   Tests modulo reasoning, in place reversal and careful edge cases.
 * HOW:
 *   1. Reduce k with k % n. If it is 0, stop.
 *   2. Reverse the whole array.
 *   3. Reverse the first k items.
 *   4. Reverse the remaining items and return the array.
 * EDGE CASES: empty array, k = 0, k larger than the length, k equal to the length, one element.
 * COMPLEXITY: O(n) time, O(1) extra space.
 */
import assert from "node:assert";

// Reverses nums[left..right] in place with two pointers.
function reverseRange(nums, left, right) {
  while (left < right) {
    const temp = nums[left];
    nums[left] = nums[right];
    nums[right] = temp;
    left++;
    right--;
  }
}

function rotate(nums, k) {
  // Brute force idea: repeat k times: pop the last item and unshift it to the
  // front. Each unshift is O(n), so the total is O(n * k).
  //
  // Extra memory idea: [...nums.slice(-k), ...nums.slice(0, n - k)], O(n) space.
  //
  // Optimised idea: three reversals, in place.

  const n = nums.length;

  // STEP 1: a rotation by n (or 0) changes nothing, so reduce k.
  // COMMON MISTAKE: n === 0 makes "k % n" NaN, so return early for empty input.
  if (n === 0) return nums;
  k = k % n;
  if (k === 0) return nums;

  // STEP 2: reverse everything. [1,2,3,4,5,6,7] -> [7,6,5,4,3,2,1]
  reverseRange(nums, 0, n - 1);

  // STEP 3: reverse the first k items. [7,6,5] -> [5,6,7]
  reverseRange(nums, 0, k - 1);

  // STEP 4: reverse the rest. [4,3,2,1] -> [1,2,3,4]
  reverseRange(nums, k, n - 1);

  // INTERVIEW TIP: walk through one small example on the whiteboard.
  return nums;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = rotate([1, 2, 3, 4, 5, 6, 7], 3);
assert.deepStrictEqual(r1, [5, 6, 7, 1, 2, 3, 4], "1. rotate by 3");
console.log("1. rotate by 3:", JSON.stringify(r1));

const r2 = rotate([-1, -100, 3, 99], 2);
assert.deepStrictEqual(r2, [3, 99, -1, -100], "2. negatives");
console.log("2. negatives:", JSON.stringify(r2));

const r3 = rotate([1, 2, 3], 4);
assert.deepStrictEqual(r3, [3, 1, 2], "3. k larger than length");
console.log("3. k larger than length:", JSON.stringify(r3));

const r4 = rotate([1, 2], 0);
assert.deepStrictEqual(r4, [1, 2], "4. k is zero");
console.log("4. k is zero:", JSON.stringify(r4));

const r5 = rotate([1], 5);
assert.deepStrictEqual(r5, [1], "5. one element");
console.log("5. one element:", JSON.stringify(r5));

const r6 = rotate([], 3);
assert.deepStrictEqual(r6, [], "6. empty array");
console.log("6. empty array:", JSON.stringify(r6));

const r7 = rotate([1, 2, 3], 3);
assert.deepStrictEqual(r7, [1, 2, 3], "7. k equals length");
console.log("7. k equals length:", JSON.stringify(r7));

const r8 = rotate([1, 2, 3, 4], 3);
assert.deepStrictEqual(r8, [2, 3, 4, 1], "8. k is length minus one");
console.log("8. k is length minus one:", JSON.stringify(r8));

const r9 = rotate([1, 2], 1);
assert.deepStrictEqual(r9, [2, 1], "9. two elements");
console.log("9. two elements:", JSON.stringify(r9));

const r10 = (() => { const a = [1, 2, 3]; return rotate(a, 1) === a; })();
assert.deepStrictEqual(r10, true, "10. same array is returned");
console.log("10. same array is returned:", JSON.stringify(r10));

console.log("All checks passed.");
