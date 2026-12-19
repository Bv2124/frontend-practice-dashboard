/**
 * WHAT:  mergeAndSort(a, b) merges two unsorted arrays and sorts the result numerically.
 * WHY:   Tests knowledge of sort(), comparators, immutability and the classic string sort trap.
 * HOW:
 *   1. Create a new array with all items of a and b.
 *   2. Sort it with the comparator (x, y) => x - y.
 *   3. Return the new array.
 * EDGE CASES: empty arrays, duplicates, negatives, multi digit numbers, inputs must not change.
 * COMPLEXITY: O((n + m) log(n + m)) time, O(n + m) space.
 */
import assert from "node:assert";

function mergeAndSort(a, b) {
  // Brute force idea: insertion sort every item into a new array (O(n^2)).
  //
  // Idea used here: let the engine sort once, O(k log k) with k = n + m.

  // STEP 1: copy into a NEW array. The spread keeps a and b untouched.
  // Analogy: pour both boxes into a new tray instead of rearranging the boxes.
  const merged = [...a, ...b];

  // STEP 2: sort with a numeric comparator.
  // COMMON MISTAKE: merged.sort() with no comparator sorts as strings,
  // so [10, 9, 1] would become [1, 10, 9].
  merged.sort((x, y) => x - y);

  // STEP 3: return the sorted copy.
  // INTERVIEW TIP: say why a comparator is needed and that sort() mutates its array.
  return merged;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = mergeAndSort([3, 1], [2, 10]);
assert.deepStrictEqual(r1, [1, 2, 3, 10], "1. mixed numbers");
console.log("1. mixed numbers:", JSON.stringify(r1));

const r2 = mergeAndSort([10, 9], [1]);
assert.deepStrictEqual(r2, [1, 9, 10], "2. string sort trap");
console.log("2. string sort trap:", JSON.stringify(r2));

const r3 = mergeAndSort([-1, 5], [-10, 0]);
assert.deepStrictEqual(r3, [-10, -1, 0, 5], "3. negatives");
console.log("3. negatives:", JSON.stringify(r3));

const r4 = mergeAndSort([2, 2], [2]);
assert.deepStrictEqual(r4, [2, 2, 2], "4. duplicates");
console.log("4. duplicates:", JSON.stringify(r4));

const r5 = mergeAndSort([], []);
assert.deepStrictEqual(r5, [], "5. both empty");
console.log("5. both empty:", JSON.stringify(r5));

const r6 = mergeAndSort([], [5, 3, 4]);
assert.deepStrictEqual(r6, [3, 4, 5], "6. one empty");
console.log("6. one empty:", JSON.stringify(r6));

const r7 = mergeAndSort([2], [1]);
assert.deepStrictEqual(r7, [1, 2], "7. single elements");
console.log("7. single elements:", JSON.stringify(r7));

const r8 = mergeAndSort([100, 25, 3], [1000, 4]);
assert.deepStrictEqual(r8, [3, 4, 25, 100, 1000], "8. big spread");
console.log("8. big spread:", JSON.stringify(r8));

const r9 = (() => { const a = [3, 1]; const b = [2]; mergeAndSort(a, b); return [a, b]; })();
assert.deepStrictEqual(r9, [[3, 1], [2]], "9. inputs not mutated");
console.log("9. inputs not mutated:", JSON.stringify(r9));

console.log("All checks passed.");
