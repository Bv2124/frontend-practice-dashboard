/**
 * WHAT:  firstUniqueChar(str) finds the first character that appears only once.
 * WHY:   A very common frequency counting question. It checks if you think in two passes.
 * HOW:
 *   1. Pass 1: count every character with a Map.
 *   2. Pass 2: walk the string in order.
 *   3. Return the first character whose count is 1, else null.
 * EDGE CASES: empty string, all duplicates, single character, emoji.
 * COMPLEXITY: O(n) time, O(k) space.
 */
import assert from "node:assert";

function firstUniqueChar(str) {
  // Brute force idea: for each character use str.indexOf(c) === str.lastIndexOf(c).
  // That scans the string for every character, so it is O(n^2).
  //
  // Optimised idea: count once, then scan once.

  // STEP 1: count every character. for...of walks code points, so emoji stay whole.
  const counts = new Map();
  for (const char of str) {
    counts.set(char, (counts.get(char) || 0) + 1);
  }

  // STEP 2: scan again IN ORIGINAL ORDER and return the first with count 1.
  // COMMON MISTAKE: asking the Map for "the first unique key" mixes up the order.
  for (const char of str) {
    if (counts.get(char) === 1) return char;
  }

  // STEP 3: nothing was unique.
  // INTERVIEW TIP: ask what to return when there is no answer (null, -1 or "").
  return null;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = firstUniqueChar("swiss");
assert.deepStrictEqual(r1, "w", "1. swiss");
console.log("1. swiss:", JSON.stringify(r1));

const r2 = firstUniqueChar("leetcode");
assert.deepStrictEqual(r2, "l", "2. leetcode");
console.log("2. leetcode:", JSON.stringify(r2));

const r3 = firstUniqueChar("loveleetcode");
assert.deepStrictEqual(r3, "v", "3. loveleetcode");
console.log("3. loveleetcode:", JSON.stringify(r3));

const r4 = firstUniqueChar("aabb");
assert.deepStrictEqual(r4, null, "4. all repeat");
console.log("4. all repeat:", JSON.stringify(r4));

const r5 = firstUniqueChar("");
assert.deepStrictEqual(r5, null, "5. empty string");
console.log("5. empty string:", JSON.stringify(r5));

const r6 = firstUniqueChar("a");
assert.deepStrictEqual(r6, "a", "6. single char");
console.log("6. single char:", JSON.stringify(r6));

const r7 = firstUniqueChar("aabbc");
assert.deepStrictEqual(r7, "c", "7. unique at the end");
console.log("7. unique at the end:", JSON.stringify(r7));

const r8 = firstUniqueChar("aA");
assert.deepStrictEqual(r8, "a", "8. case sensitive");
console.log("8. case sensitive:", JSON.stringify(r8));

const r9 = firstUniqueChar("😀a😀");
assert.deepStrictEqual(r9, "a", "9. emoji");
console.log("9. emoji:", JSON.stringify(r9));

console.log("All checks passed.");
