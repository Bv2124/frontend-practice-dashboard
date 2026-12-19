/**
 * WHAT:  longestCommonPrefix(strs) finds the longest shared start of all strings.
 * WHY:   A string scanning problem that checks loop bounds and early exits.
 * HOW:
 *   1. If the list is empty, return an empty string.
 *   2. Use the first string as the reference.
 *   3. For each index i, compare the character in every other string.
 *   4. On a mismatch or a short string, return the reference up to i.
 * EDGE CASES: empty list, empty string in the list, one string, identical strings, prefix is a whole string.
 * COMPLEXITY: O(S) time (S = total characters), O(1) extra space.
 */
import assert from "node:assert";

function longestCommonPrefix(strs) {
  // Brute force idea: try every prefix length of the first string and test it
  // against every string. It repeats a lot of comparisons.
  //
  // Optimised idea: vertical scan, stop at the first column that disagrees.

  // STEP 1: no strings means no prefix.
  if (strs.length === 0) return "";

  // STEP 2: the first string is the reference. The answer can not be longer.
  const first = strs[0];

  // STEP 3: go column by column.
  for (let i = 0; i < first.length; i++) {
    const char = first[i];

    // STEP 4: every other string must have the same char at index i.
    for (let s = 1; s < strs.length; s++) {
      // COMMON MISTAKE: not checking "i === strs[s].length". A shorter string
      // has no char here, so the prefix ends.
      if (i === strs[s].length || strs[s][i] !== char) {
        return first.slice(0, i);
      }
    }
  }

  // STEP 5: the whole first string is shared (or the list had one string).
  // INTERVIEW TIP: mention the sorting trick: compare only the first and last
  // string of the sorted list.
  return first;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = longestCommonPrefix(["flower", "flow", "flight"]);
assert.deepStrictEqual(r1, "fl", "1. flower flow flight");
console.log("1. flower flow flight:", JSON.stringify(r1));

const r2 = longestCommonPrefix(["dog", "racecar", "car"]);
assert.deepStrictEqual(r2, "", "2. no prefix");
console.log("2. no prefix:", JSON.stringify(r2));

const r3 = longestCommonPrefix(["interview", "internet", "interval"]);
assert.deepStrictEqual(r3, "inter", "3. inter");
console.log("3. inter:", JSON.stringify(r3));

const r4 = longestCommonPrefix(["ab", "a"]);
assert.deepStrictEqual(r4, "a", "4. one is a prefix of the other");
console.log("4. one is a prefix of the other:", JSON.stringify(r4));

const r5 = longestCommonPrefix(["abc", "abc"]);
assert.deepStrictEqual(r5, "abc", "5. identical strings");
console.log("5. identical strings:", JSON.stringify(r5));

const r6 = longestCommonPrefix(["", "b"]);
assert.deepStrictEqual(r6, "", "6. empty string in list");
console.log("6. empty string in list:", JSON.stringify(r6));

const r7 = longestCommonPrefix([]);
assert.deepStrictEqual(r7, "", "7. empty list");
console.log("7. empty list:", JSON.stringify(r7));

const r8 = longestCommonPrefix(["alone"]);
assert.deepStrictEqual(r8, "alone", "8. single string");
console.log("8. single string:", JSON.stringify(r8));

const r9 = longestCommonPrefix(["Abc", "abc"]);
assert.deepStrictEqual(r9, "", "9. case sensitive");
console.log("9. case sensitive:", JSON.stringify(r9));

const r10 = longestCommonPrefix(["a", "ab", "abc"]);
assert.deepStrictEqual(r10, "a", "10. short string first");
console.log("10. short string first:", JSON.stringify(r10));

console.log("All checks passed.");
