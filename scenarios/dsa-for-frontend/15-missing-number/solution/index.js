/**
 * WHAT:  missingNumber(nums) finds the one number from 0..n that is not in the array.
 * WHY:   Tests math thinking and bit tricks as an alternative to extra memory.
 * HOW:
 *   1. Start the XOR result with n (the length).
 *   2. For every index i, XOR with i and with nums[i].
 *   3. Every number that exists appears twice and cancels.
 *   4. The value that is left is the missing number.
 * EDGE CASES: empty array (answer 0), missing 0, missing n, single element.
 * COMPLEXITY: O(n) time, O(1) space.
 */
import assert from "node:assert";

function missingNumber(nums) {
  // Brute force idea: for each v in 0..n check nums.includes(v). O(n^2).
  //
  // Sum idea: n * (n + 1) / 2 - sum(nums). O(n) time, O(1) space.
  // (In languages with fixed size integers the sum can overflow.)
  //
  // XOR idea used here: x ^ x = 0, so matching numbers cancel.

  // STEP 1: n is the biggest number of the range. Start with it.
  const n = nums.length;
  let result = n;

  // STEP 2: XOR every index and every value.
  // Each number that exists shows up once as an index and once as a value,
  // so the pair cancels. Analogy: two socks of the same pair cancel out.
  for (let i = 0; i < n; i++) {
    result ^= i ^ nums[i];
  }

  // STEP 3: only the missing number never gets cancelled.
  // COMMON MISTAKE: starting result at 0 forgets the number n itself.
  // INTERVIEW TIP: offer the sum formula first, then XOR as the overflow-proof option.
  return result;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = missingNumber([3, 0, 1]);
assert.deepStrictEqual(r1, 2, "1. classic");
console.log("1. classic:", JSON.stringify(r1));

const r2 = missingNumber([0, 1]);
assert.deepStrictEqual(r2, 2, "2. missing n");
console.log("2. missing n:", JSON.stringify(r2));

const r3 = missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]);
assert.deepStrictEqual(r3, 8, "3. longer array");
console.log("3. longer array:", JSON.stringify(r3));

const r4 = missingNumber([0]);
assert.deepStrictEqual(r4, 1, "4. single element, missing 1");
console.log("4. single element, missing 1:", JSON.stringify(r4));

const r5 = missingNumber([1]);
assert.deepStrictEqual(r5, 0, "5. single element, missing 0");
console.log("5. single element, missing 0:", JSON.stringify(r5));

const r6 = missingNumber([]);
assert.deepStrictEqual(r6, 0, "6. empty array");
console.log("6. empty array:", JSON.stringify(r6));

const r7 = missingNumber([1, 2, 3, 4]);
assert.deepStrictEqual(r7, 0, "7. missing zero in a longer array");
console.log("7. missing zero in a longer array:", JSON.stringify(r7));

const r8 = missingNumber([2, 0, 3]);
assert.deepStrictEqual(r8, 1, "8. unsorted");
console.log("8. unsorted:", JSON.stringify(r8));

console.log("All checks passed.");
