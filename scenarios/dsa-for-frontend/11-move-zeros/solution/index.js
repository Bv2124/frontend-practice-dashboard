/**
 * WHAT:  moveZeroes(nums) moves all zeros to the end in place and keeps the other order.
 * WHY:   A classic in place two pointer problem. It shows if you can avoid extra arrays.
 * HOW:
 *   1. k is the next write position for a non-zero value.
 *   2. Scan with i. If nums[i] is not 0, swap it into position k and move k.
 *   3. All zeros end up after k.
 *   4. Return the same array.
 * EDGE CASES: empty array, no zeros, all zeros, zeros at the end already, negatives.
 * COMPLEXITY: O(n) time, O(1) extra space.
 */
import assert from "node:assert";

function moveZeroes(nums) {
  // Brute force idea: build a new array with filter(x => x !== 0) and then
  // append the missing zeros. Easy, but it needs O(n) extra memory and the task
  // asks to change the given array.
  //
  // Optimised idea: one pass, swap non-zero values forward.

  // STEP 1: k = the position where the next non-zero value belongs.
  let k = 0;

  // STEP 2: i reads every element once.
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      // STEP 3: swap the non-zero value into place. When i === k the swap is a
      // harmless no-op. Everything between k and i is zeros, so swapping pushes
      // a zero backwards.
      const temp = nums[k];
      nums[k] = nums[i];
      nums[i] = temp;
      k++;
    }
  }

  // STEP 4: return the SAME array, now with the zeros at the end.
  // COMMON MISTAKE: returning a new array when the task says "in place".
  // INTERVIEW TIP: say "relative order is stable because I only move forward".
  return nums;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = moveZeroes([0, 1, 0, 3, 12]);
assert.deepStrictEqual(r1, [1, 3, 12, 0, 0], "1. classic");
console.log("1. classic:", JSON.stringify(r1));

const r2 = moveZeroes([0]);
assert.deepStrictEqual(r2, [0], "2. single zero");
console.log("2. single zero:", JSON.stringify(r2));

const r3 = moveZeroes([1, 2]);
assert.deepStrictEqual(r3, [1, 2], "3. no zeros");
console.log("3. no zeros:", JSON.stringify(r3));

const r4 = moveZeroes([0, 0, 1]);
assert.deepStrictEqual(r4, [1, 0, 0], "4. zeros first");
console.log("4. zeros first:", JSON.stringify(r4));

const r5 = moveZeroes([-1, 0, -2]);
assert.deepStrictEqual(r5, [-1, -2, 0], "5. negatives");
console.log("5. negatives:", JSON.stringify(r5));

const r6 = moveZeroes([]);
assert.deepStrictEqual(r6, [], "6. empty array");
console.log("6. empty array:", JSON.stringify(r6));

const r7 = moveZeroes([0, 0, 0]);
assert.deepStrictEqual(r7, [0, 0, 0], "7. all zeros");
console.log("7. all zeros:", JSON.stringify(r7));

const r8 = moveZeroes([4, 5, 0, 0]);
assert.deepStrictEqual(r8, [4, 5, 0, 0], "8. zeros already at the end");
console.log("8. zeros already at the end:", JSON.stringify(r8));

const r9 = (() => { const a = [0, 1]; return moveZeroes(a) === a; })();
assert.deepStrictEqual(r9, true, "9. same array is returned");
console.log("9. same array is returned:", JSON.stringify(r9));

const r10 = (() => { const a = [0, 2, 0, 1]; moveZeroes(a); return a; })();
assert.deepStrictEqual(r10, [2, 1, 0, 0], "10. array changed in place");
console.log("10. array changed in place:", JSON.stringify(r10));

console.log("All checks passed.");
