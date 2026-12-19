/**
 * WHAT:  secondLargest(nums) returns the second biggest distinct number, or null.
 * WHY:   Tests if you can replace sorting with a single pass and handle duplicates and negatives.
 * HOW:
 *   1. Keep largest and second, both null at the start.
 *   2. A bigger number pushes the old largest down to second.
 *   3. A number between second and largest replaces second.
 *   4. Equal values are ignored. Return second at the end.
 * EDGE CASES: empty array, one element, all equal, duplicates of the maximum, negatives.
 * COMPLEXITY: O(n) time, O(1) space.
 */
import assert from "node:assert";

function secondLargest(nums) {
  // Brute force idea: sort a copy descending, remove duplicates, take index 1.
  // That is O(n log n) and needs extra memory.
  //
  // Optimised idea: one pass with two variables.

  // STEP 1: start with "nothing found yet".
  // COMMON MISTAKE: starting at 0 fails for arrays of negative numbers.
  let largest = null;
  let second = null;

  // STEP 2: look at every number once.
  for (const n of nums) {
    if (largest === null || n > largest) {
      // New champion: the old champion becomes the runner up.
      second = largest;
      largest = n;
    } else if (n < largest && (second === null || n > second)) {
      // Not the champion, but better than the current runner up.
      second = n;
    }
    // If n === largest we do nothing: duplicates of the max do not count.
  }

  // STEP 3: null means there were fewer than two distinct values.
  // INTERVIEW TIP: ask if duplicates count. Here they do not.
  return second;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = secondLargest([3, 1, 4, 2]);
assert.deepStrictEqual(r1, 3, "1. normal");
console.log("1. normal:", JSON.stringify(r1));

const r2 = secondLargest([5, 5, 4]);
assert.deepStrictEqual(r2, 4, "2. duplicate max");
console.log("2. duplicate max:", JSON.stringify(r2));

const r3 = secondLargest([10, 9, 10, 8]);
assert.deepStrictEqual(r3, 9, "3. max twice in the middle");
console.log("3. max twice in the middle:", JSON.stringify(r3));

const r4 = secondLargest([-1, -5, -3]);
assert.deepStrictEqual(r4, -3, "4. negatives");
console.log("4. negatives:", JSON.stringify(r4));

const r5 = secondLargest([5, 5, 5]);
assert.deepStrictEqual(r5, null, "5. all equal");
console.log("5. all equal:", JSON.stringify(r5));

const r6 = secondLargest([7]);
assert.deepStrictEqual(r6, null, "6. single element");
console.log("6. single element:", JSON.stringify(r6));

const r7 = secondLargest([]);
assert.deepStrictEqual(r7, null, "7. empty array");
console.log("7. empty array:", JSON.stringify(r7));

const r8 = secondLargest([1, 2]);
assert.deepStrictEqual(r8, 1, "8. two elements");
console.log("8. two elements:", JSON.stringify(r8));

const r9 = secondLargest([1, 2, 3, 4, 5]);
assert.deepStrictEqual(r9, 4, "9. ascending");
console.log("9. ascending:", JSON.stringify(r9));

const r10 = (() => { const a = [3, 1, 2]; secondLargest(a); return a; })();
assert.deepStrictEqual(r10, [3, 1, 2], "10. input not mutated");
console.log("10. input not mutated:", JSON.stringify(r10));

console.log("All checks passed.");
