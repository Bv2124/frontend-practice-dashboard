/**
 * WHAT:  twoSum(nums, target) returns the indices of two numbers that add up to target.
 * WHY:   The most famous hash map question. It checks if you trade memory for speed.
 * HOW:
 *   1. Create a Map from value to index.
 *   2. For each number, compute the complement (target - number).
 *   3. If the complement is in the Map, return [its index, current index].
 *   4. Otherwise store the current number and move on.
 * EDGE CASES: no pair, empty array, one element, duplicate values, negatives, index 0.
 * COMPLEXITY: O(n) time, O(n) space.
 */
import assert from "node:assert";

function twoSum(nums, target) {
  // Brute force idea: two nested loops try every pair (i, j). O(n^2) time.
  //   for (let i...) for (let j = i + 1...) if (nums[i] + nums[j] === target) ...
  //
  // Optimised idea: remember what we have seen, look up the partner in O(1).

  // STEP 1: value -> index of numbers we have already walked past.
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    // STEP 2: the partner this number needs.
    const complement = target - nums[i];

    // STEP 3: have we already seen the partner?
    // COMMON MISTAKE: using "if (seen.get(complement))" fails when the index is 0.
    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }

    // STEP 4: remember this number AFTER the check, so it can not pair with itself.
    seen.set(nums[i], i);
  }

  // STEP 5: no pair adds up to the target.
  // INTERVIEW TIP: ask if a solution is guaranteed; here we return [] when none exists.
  return [];
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = twoSum([2, 7, 11, 15], 9);
assert.deepStrictEqual(r1, [0, 1], "1. two sum");
console.log("1. two sum:", JSON.stringify(r1));

const r2 = twoSum([3, 2, 4], 6);
assert.deepStrictEqual(r2, [1, 2], "2. pair in the middle");
console.log("2. pair in the middle:", JSON.stringify(r2));

const r3 = twoSum([3, 3], 6);
assert.deepStrictEqual(r3, [0, 1], "3. duplicates");
console.log("3. duplicates:", JSON.stringify(r3));

const r4 = twoSum([-3, 4, 3, 90], 0);
assert.deepStrictEqual(r4, [0, 2], "4. negatives and zero target");
console.log("4. negatives and zero target:", JSON.stringify(r4));

const r5 = twoSum([1, 2, 3], 7);
assert.deepStrictEqual(r5, [], "5. no pair");
console.log("5. no pair:", JSON.stringify(r5));

const r6 = twoSum([], 5);
assert.deepStrictEqual(r6, [], "6. empty array");
console.log("6. empty array:", JSON.stringify(r6));

const r7 = twoSum([3], 6);
assert.deepStrictEqual(r7, [], "7. single element can not pair with itself");
console.log("7. single element can not pair with itself:", JSON.stringify(r7));

const r8 = twoSum([1, 5, 9, 14], 23);
assert.deepStrictEqual(r8, [2, 3], "8. pair at the end");
console.log("8. pair at the end:", JSON.stringify(r8));

const r9 = twoSum([0, 4, 3, 0], 0);
assert.deepStrictEqual(r9, [0, 3], "9. zeros");
console.log("9. zeros:", JSON.stringify(r9));

console.log("All checks passed.");
