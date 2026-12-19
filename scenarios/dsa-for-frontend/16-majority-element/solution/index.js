/**
 * WHAT:  majorityElement(nums) returns the value that occurs more than n/2 times, or null.
 * WHY:   Compares three solutions (Map, sort, voting) and rewards the clever O(1) space idea.
 * HOW:
 *   1. Pass 1: Boyer-Moore voting picks a candidate.
 *   2. Pass 2: count how often the candidate really appears.
 *   3. Return it only if the count is greater than n / 2, else null.
 * EDGE CASES: empty array, one element, exactly half (no majority), negatives, all equal.
 * COMPLEXITY: O(n) time, O(1) space.
 */
import assert from "node:assert";

function majorityElement(nums) {
  // Brute force idea: for each value count it with a nested loop. O(n^2).
  // Map idea: count with a Map, return the value with count > n/2. O(n) space.
  // Sorting idea: the middle item of the sorted array. O(n log n).
  //
  // Optimised idea: Boyer-Moore voting, O(n) time and O(1) space.

  // STEP 1: voting pass. A different value cancels one vote of the candidate.
  // Analogy: pairs of different people "knock each other out". A true majority
  // has more members than everyone else together, so someone from it survives.
  let candidate = null;
  let count = 0;

  for (const n of nums) {
    if (count === 0) {
      candidate = n; // nobody left standing: take a new candidate
      count = 1;
    } else if (n === candidate) {
      count++;
    } else {
      count--;
    }
  }

  // STEP 2: verification pass.
  // COMMON MISTAKE: skipping this when a majority is not guaranteed.
  // [1, 2, 3] ends with a candidate, but nobody is a majority.
  let occurrences = 0;
  for (const n of nums) {
    if (n === candidate) occurrences++;
  }

  // STEP 3: strictly MORE than half. Exactly half does not count.
  // INTERVIEW TIP: if the problem guarantees a majority, say you can skip step 2.
  return occurrences > nums.length / 2 ? candidate : null;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = majorityElement([3, 2, 3]);
assert.deepStrictEqual(r1, 3, "1. three elements");
console.log("1. three elements:", JSON.stringify(r1));

const r2 = majorityElement([2, 2, 1, 1, 1, 2, 2]);
assert.deepStrictEqual(r2, 2, "2. seven elements");
console.log("2. seven elements:", JSON.stringify(r2));

const r3 = majorityElement([1]);
assert.deepStrictEqual(r3, 1, "3. single element");
console.log("3. single element:", JSON.stringify(r3));

const r4 = majorityElement([-1, -1, 2]);
assert.deepStrictEqual(r4, -1, "4. negative majority");
console.log("4. negative majority:", JSON.stringify(r4));

const r5 = majorityElement([1, 2, 3]);
assert.deepStrictEqual(r5, null, "5. no majority");
console.log("5. no majority:", JSON.stringify(r5));

const r6 = majorityElement([1, 1, 2, 2]);
assert.deepStrictEqual(r6, null, "6. exactly half is not enough");
console.log("6. exactly half is not enough:", JSON.stringify(r6));

const r7 = majorityElement([]);
assert.deepStrictEqual(r7, null, "7. empty array");
console.log("7. empty array:", JSON.stringify(r7));

const r8 = majorityElement([5, 5, 5, 5]);
assert.deepStrictEqual(r8, 5, "8. all equal");
console.log("8. all equal:", JSON.stringify(r8));

const r9 = majorityElement([1, 2, 2, 2, 3, 2]);
assert.deepStrictEqual(r9, 2, "9. majority at the end");
console.log("9. majority at the end:", JSON.stringify(r9));

const r10 = majorityElement([1, 2, 1, 2, 3]);
assert.deepStrictEqual(r10, null, "10. candidate that is not a majority");
console.log("10. candidate that is not a majority:", JSON.stringify(r10));

console.log("All checks passed.");
