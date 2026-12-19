/**
 * WHAT:  findMaxConsecutiveOnes(nums) returns the length of the longest run of 1s.
 * WHY:   A gentle counting problem that checks your loop and reset logic.
 * HOW:
 *   1. run = 0 and best = 0.
 *   2. If the value is 1, add one to run and update best.
 *   3. If the value is 0, set run back to 0.
 *   4. Return best.
 * EDGE CASES: empty array, no ones, all ones, run at the very end, single element.
 * COMPLEXITY: O(n) time, O(1) space.
 */
import assert from "node:assert";

function findMaxConsecutiveOnes(nums) {
  // Brute force idea: for every start index count forward while the value is 1.
  // That repeats work inside long runs: O(n^2) in the worst case.
  //
  // Optimised idea: one pass with a running counter.

  // STEP 1: the streak we are in right now, and the best streak so far.
  let run = 0;
  let best = 0;

  // STEP 2: look at each value exactly once.
  for (const value of nums) {
    if (value === 1) {
      // STEP 3: the streak grows. Update the record immediately.
      // COMMON MISTAKE: updating best only on a 0 loses a streak at the array end.
      run++;
      if (run > best) best = run;
    } else {
      // STEP 4: a zero breaks the streak. Analogy: a loss resets a winning streak.
      run = 0;
    }
  }

  // INTERVIEW TIP: mention that this is the same shape as Kadane's algorithm.
  return best;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = findMaxConsecutiveOnes([1, 1, 0, 1, 1, 1]);
assert.deepStrictEqual(r1, 3, "1. classic");
console.log("1. classic:", JSON.stringify(r1));

const r2 = findMaxConsecutiveOnes([1, 0, 1, 0]);
assert.deepStrictEqual(r2, 1, "2. isolated ones");
console.log("2. isolated ones:", JSON.stringify(r2));

const r3 = findMaxConsecutiveOnes([1, 1, 1]);
assert.deepStrictEqual(r3, 3, "3. all ones");
console.log("3. all ones:", JSON.stringify(r3));

const r4 = findMaxConsecutiveOnes([0, 0]);
assert.deepStrictEqual(r4, 0, "4. no ones");
console.log("4. no ones:", JSON.stringify(r4));

const r5 = findMaxConsecutiveOnes([]);
assert.deepStrictEqual(r5, 0, "5. empty array");
console.log("5. empty array:", JSON.stringify(r5));

const r6 = findMaxConsecutiveOnes([1]);
assert.deepStrictEqual(r6, 1, "6. single one");
console.log("6. single one:", JSON.stringify(r6));

const r7 = findMaxConsecutiveOnes([1, 1, 1, 0, 1]);
assert.deepStrictEqual(r7, 3, "7. longest run at the start");
console.log("7. longest run at the start:", JSON.stringify(r7));

const r8 = findMaxConsecutiveOnes([0, 1, 1]);
assert.deepStrictEqual(r8, 2, "8. longest run at the end");
console.log("8. longest run at the end:", JSON.stringify(r8));

const r9 = findMaxConsecutiveOnes([0, 1, 1, 0, 1]);
assert.deepStrictEqual(r9, 2, "9. run in the middle");
console.log("9. run in the middle:", JSON.stringify(r9));

console.log("All checks passed.");
