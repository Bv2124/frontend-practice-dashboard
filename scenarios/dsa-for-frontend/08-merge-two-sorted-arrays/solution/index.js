/**
 * WHAT:  mergeSorted(a, b) merges two sorted arrays into one sorted array.
 * WHY:   It is the core of merge sort and tests two pointers and clean loop conditions.
 * HOW:
 *   1. Use pointers i and j for the two arrays.
 *   2. While both have items, push the smaller current item and move its pointer.
 *   3. Append what is left of whichever array still has items.
 * EDGE CASES: empty arrays, one array much longer, duplicates, negatives, inputs must not change.
 * COMPLEXITY: O(n + m) time, O(n + m) space.
 */
import assert from "node:assert";

function mergeSorted(a, b) {
  // Brute force idea: [...a, ...b].sort((x, y) => x - y). It works, but costs
  // O((n+m) log(n+m)) and ignores that the inputs are already sorted.
  //
  // Optimised idea: two pointers, one pass.

  // STEP 1: result array and one pointer per input.
  const result = [];
  let i = 0;
  let j = 0;

  // STEP 2: while both arrays still have items, take the smaller front item.
  // "<=" takes from a first on ties, which keeps equal items in their input order.
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i]);
      i++;
    } else {
      result.push(b[j]);
      j++;
    }
  }

  // STEP 3: one array is finished. Copy whatever is left of the other.
  // COMMON MISTAKE: forgetting this step and losing the tail of the longer array.
  while (i < a.length) result.push(a[i++]);
  while (j < b.length) result.push(b[j++]);

  // INTERVIEW TIP: mention this is exactly the "merge" half of merge sort.
  return result;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = mergeSorted([1, 3, 5], [2, 4, 6]);
assert.deepStrictEqual(r1, [1, 2, 3, 4, 5, 6], "1. interleaved");
console.log("1. interleaved:", JSON.stringify(r1));

const r2 = mergeSorted([1, 2, 3], [4, 5]);
assert.deepStrictEqual(r2, [1, 2, 3, 4, 5], "2. b is all larger");
console.log("2. b is all larger:", JSON.stringify(r2));

const r3 = mergeSorted([4, 5], [1, 2, 3]);
assert.deepStrictEqual(r3, [1, 2, 3, 4, 5], "3. b is all smaller");
console.log("3. b is all smaller:", JSON.stringify(r3));

const r4 = mergeSorted([], [1]);
assert.deepStrictEqual(r4, [1], "4. a empty");
console.log("4. a empty:", JSON.stringify(r4));

const r5 = mergeSorted([1], []);
assert.deepStrictEqual(r5, [1], "5. b empty");
console.log("5. b empty:", JSON.stringify(r5));

const r6 = mergeSorted([], []);
assert.deepStrictEqual(r6, [], "6. both empty");
console.log("6. both empty:", JSON.stringify(r6));

const r7 = mergeSorted([1, 1], [1]);
assert.deepStrictEqual(r7, [1, 1, 1], "7. duplicates");
console.log("7. duplicates:", JSON.stringify(r7));

const r8 = mergeSorted([-5, -1], [-3, 0]);
assert.deepStrictEqual(r8, [-5, -3, -1, 0], "8. negatives");
console.log("8. negatives:", JSON.stringify(r8));

const r9 = mergeSorted([9, 100], [10, 20]);
assert.deepStrictEqual(r9, [9, 10, 20, 100], "9. two digit numbers");
console.log("9. two digit numbers:", JSON.stringify(r9));

const r10 = (() => { const a = [1, 3]; const b = [2]; mergeSorted(a, b); return [a, b]; })();
assert.deepStrictEqual(r10, [[1, 3], [2]], "10. inputs not mutated");
console.log("10. inputs not mutated:", JSON.stringify(r10));

console.log("All checks passed.");
