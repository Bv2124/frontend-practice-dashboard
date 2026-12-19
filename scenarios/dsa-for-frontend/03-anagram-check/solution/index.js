/**
 * WHAT:  isAnagram(a, b) tells if two strings use exactly the same characters with the same counts.
 * WHY:   A classic hash map question. It shows if you reach for counting instead of sorting.
 * HOW:
 *   1. If the lengths differ, return false.
 *   2. Count every character of a in a Map.
 *   3. For every character of b, decrease its count. Missing or zero means false.
 *   4. If we get to the end, the strings are anagrams.
 * EDGE CASES: empty strings, different lengths, same letters but different counts, unicode characters.
 * COMPLEXITY: O(n) time, O(k) space (k = distinct characters).
 */
import assert from "node:assert";

function isAnagram(a, b) {
  // Brute force idea: sort both strings and compare them (O(n log n)):
  //   [...a].sort().join("") === [...b].sort().join("")
  //
  // Optimised idea: count characters, O(n).

  // STEP 1: different lengths can never be anagrams.
  if (a.length !== b.length) return false;

  // STEP 2: count every character of the first string.
  // Analogy: pour the tiles of bag A onto a table and count each letter.
  const counts = new Map();
  for (const char of a) {
    counts.set(char, (counts.get(char) || 0) + 1);
  }

  // STEP 3: remove the tiles of bag B one by one.
  // COMMON MISTAKE: only checking that the same letters exist, not the counts.
  for (const char of b) {
    const remaining = counts.get(char);
    if (!remaining) return false; // missing letter, or already used up
    counts.set(char, remaining - 1);
  }

  // STEP 4: same length and nothing was left over, so it is an anagram.
  // INTERVIEW TIP: mention the sort version first, then improve it to O(n).
  return true;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = isAnagram("listen", "silent");
assert.deepStrictEqual(r1, true, "1. listen/silent");
console.log("1. listen/silent:", JSON.stringify(r1));

const r2 = isAnagram("rat", "car");
assert.deepStrictEqual(r2, false, "2. rat/car");
console.log("2. rat/car:", JSON.stringify(r2));

const r3 = isAnagram("", "");
assert.deepStrictEqual(r3, true, "3. both empty");
console.log("3. both empty:", JSON.stringify(r3));

const r4 = isAnagram("a", "ab");
assert.deepStrictEqual(r4, false, "4. different length");
console.log("4. different length:", JSON.stringify(r4));

const r5 = isAnagram("aab", "abb");
assert.deepStrictEqual(r5, false, "5. same letters, other counts");
console.log("5. same letters, other counts:", JSON.stringify(r5));

const r6 = isAnagram("anagram", "nagaram");
assert.deepStrictEqual(r6, true, "6. anagram/nagaram");
console.log("6. anagram/nagaram:", JSON.stringify(r6));

const r7 = isAnagram("Ab", "ab");
assert.deepStrictEqual(r7, false, "7. case sensitive");
console.log("7. case sensitive:", JSON.stringify(r7));

const r8 = isAnagram("a😀", "😀a");
assert.deepStrictEqual(r8, true, "8. emoji");
console.log("8. emoji:", JSON.stringify(r8));

const r9 = isAnagram("a b", "ab ");
assert.deepStrictEqual(r9, true, "9. spaces count");
console.log("9. spaces count:", JSON.stringify(r9));

console.log("All checks passed.");
