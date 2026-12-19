/**
 * WHAT:  maxSubarray(nums) returns the maximum sum of a continuous, non-empty subarray.
 * WHY:   The standard dynamic programming warm up. It checks if you can turn O(n squared) into O(n).
 * HOW:
 *   1. current = best sum of a subarray that ends at the current index.
 *   2. For each number: current = max(number, current + number).
 *   3. best = max(best, current).
 *   4. Return best.
 * EDGE CASES: empty array, one element, all negative, zeros, whole array is the answer.
 * COMPLEXITY: O(n) time, O(1) space.
 */
import assert from "node:assert";

function maxSubarray(nums) {
  // Brute force idea: try every start i and every end j, keep a running sum.
  // O(n^2) time. It is fine as a first answer, then improve it.
  //
  // Optimised idea (Kadane): one pass, decide at each step "extend or restart".

  // STEP 1: empty input has no subarray; the task says to return 0.
  if (nums.length === 0) return 0;

  // STEP 2: start from the first element.
  // COMMON MISTAKE: starting best at 0 breaks arrays like [-3, -1, -2] (answer -1).
  let current = nums[0]; // best sum of a subarray that ENDS at this index
  let best = nums[0]; // best sum seen anywhere

  // STEP 3: look at every other number once.
  for (let i = 1; i < nums.length; i++) {
    const n = nums[i];
    // Extend the old subarray (current + n) or start fresh at n.
    // Analogy: if the trail so far lost altitude, forget it and start counting again.
    current = Math.max(n, current + n);
    best = Math.max(best, current);
  }

  // STEP 4: the best sum found.
  // INTERVIEW TIP: name it "Kadane's algorithm" and call it dynamic programming
  // with O(1) memory, since only the previous state matters.
  return best;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]);
assert.deepStrictEqual(r1, 6, "1. classic");
console.log("1. classic:", JSON.stringify(r1));

const r2 = maxSubarray([1]);
assert.deepStrictEqual(r2, 1, "2. single element");
console.log("2. single element:", JSON.stringify(r2));

const r3 = maxSubarray([5, 4, -1, 7, 8]);
assert.deepStrictEqual(r3, 23, "3. whole array");
console.log("3. whole array:", JSON.stringify(r3));

const r4 = maxSubarray([-3, -1, -2]);
assert.deepStrictEqual(r4, -1, "4. all negative");
console.log("4. all negative:", JSON.stringify(r4));

const r5 = maxSubarray([]);
assert.deepStrictEqual(r5, 0, "5. empty array");
console.log("5. empty array:", JSON.stringify(r5));

const r6 = maxSubarray([-5]);
assert.deepStrictEqual(r6, -5, "6. single negative");
console.log("6. single negative:", JSON.stringify(r6));

const r7 = maxSubarray([0, 0]);
assert.deepStrictEqual(r7, 0, "7. zeros");
console.log("7. zeros:", JSON.stringify(r7));

const r8 = maxSubarray([2, -10, 3, 4]);
assert.deepStrictEqual(r8, 7, "8. restart after a deep dip");
console.log("8. restart after a deep dip:", JSON.stringify(r8));

const r9 = maxSubarray([2, -1, 2]);
assert.deepStrictEqual(r9, 3, "9. extend through a small dip");
console.log("9. extend through a small dip:", JSON.stringify(r9));

console.log("All checks passed.");
