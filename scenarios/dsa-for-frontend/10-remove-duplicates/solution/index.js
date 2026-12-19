/**
 * WHAT:  removeDuplicates keeps one copy of each value; removeDuplicatesSorted does it in place for sorted input.
 * WHY:   Shows Set knowledge and the in place two pointer technique asked in many screens.
 * HOW:
 *   1. General: build a Set and spread it into an array.
 *   2. Sorted: keep a write index k and compare each value with nums[k - 1].
 *   3. If different, write it at nums[k] and increase k.
 *   4. Return k as the length of the unique prefix.
 * EDGE CASES: empty array, all equal, no duplicates, mixed types (1 and "1"), NaN.
 * COMPLEXITY: Set version O(n) time, O(n) space. Sorted version O(n) time, O(1) space.
 */
import assert from "node:assert";

function removeDuplicates(arr) {
  // Brute force idea: arr.filter((x, i) => arr.indexOf(x) === i).
  // indexOf scans the array each time, so this is O(n^2).
  //
  // Optimised idea: a Set, O(n).

  // STEP 1: a Set stores each value once and keeps insertion order.
  // COMMON MISTAKE: Set compares with SameValueZero, so NaN is equal to NaN.
  // That is what we want here, but know it for the interview.
  const unique = new Set(arr);

  // STEP 2: turn the Set back into a new array (the input is not touched).
  return [...unique];
}

function removeDuplicatesSorted(nums) {
  // STEP 3: in a sorted array equal values are neighbours.
  // k is the write position: nums[0..k-1] holds the unique values so far.
  if (nums.length === 0) return 0;
  let k = 1;

  for (let i = 1; i < nums.length; i++) {
    // STEP 4: a new value? Write it at k and move k forward.
    if (nums[i] !== nums[k - 1]) {
      nums[k] = nums[i];
      k++;
    }
  }

  // STEP 5: k is the count of unique values. The tail is leftover and ignored.
  // INTERVIEW TIP: say "I read with i and write with k, two pointers."
  return k;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = removeDuplicates([1, 2, 2, 3, 1]);
assert.deepStrictEqual(r1, [1, 2, 3], "1. set version");
console.log("1. set version:", JSON.stringify(r1));

const r2 = removeDuplicates([1, "1", 1]);
assert.deepStrictEqual(r2, [1, "1"], "2. types matter");
console.log("2. types matter:", JSON.stringify(r2));

const r3 = removeDuplicates([]);
assert.deepStrictEqual(r3, [], "3. empty array");
console.log("3. empty array:", JSON.stringify(r3));

const r4 = removeDuplicates([3, 2, 1]);
assert.deepStrictEqual(r4, [3, 2, 1], "4. no duplicates");
console.log("4. no duplicates:", JSON.stringify(r4));

const r5 = removeDuplicates([7, 7, 7]);
assert.deepStrictEqual(r5, [7], "5. all equal");
console.log("5. all equal:", JSON.stringify(r5));

const r6 = removeDuplicates([NaN, NaN, 1]);
assert.deepStrictEqual(r6, [NaN, 1], "6. NaN counts as equal");
console.log("6. NaN counts as equal:", JSON.stringify(r6));

const r7 = (() => { const a = [1, 1, 2]; removeDuplicates(a); return a; })();
assert.deepStrictEqual(r7, [1, 1, 2], "7. input not mutated");
console.log("7. input not mutated:", JSON.stringify(r7));

const r8 = removeDuplicatesSorted([0, 0, 1, 1, 1, 2, 2, 3]);
assert.deepStrictEqual(r8, 4, "8. sorted: returned length");
console.log("8. sorted: returned length:", JSON.stringify(r8));

const r9 = (() => { const a = [0, 0, 1, 1, 1, 2, 2, 3]; const k = removeDuplicatesSorted(a); return a.slice(0, k); })();
assert.deepStrictEqual(r9, [0, 1, 2, 3], "9. sorted: unique prefix");
console.log("9. sorted: unique prefix:", JSON.stringify(r9));

const r10 = removeDuplicatesSorted([1, 1]);
assert.deepStrictEqual(r10, 1, "10. sorted: two equal");
console.log("10. sorted: two equal:", JSON.stringify(r10));

const r11 = removeDuplicatesSorted([]);
assert.deepStrictEqual(r11, 0, "11. sorted: empty");
console.log("11. sorted: empty:", JSON.stringify(r11));

const r12 = removeDuplicatesSorted([5]);
assert.deepStrictEqual(r12, 1, "12. sorted: single");
console.log("12. sorted: single:", JSON.stringify(r12));

console.log("All checks passed.");
