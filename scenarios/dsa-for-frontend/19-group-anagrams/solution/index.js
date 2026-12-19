/**
 * WHAT:  groupAnagrams(strs) buckets words that are anagrams of each other.
 * WHY:   Combines sorting, hashing and the idea of a canonical key, very common in screens.
 * HOW:
 *   1. For each word, build the key by sorting its letters.
 *   2. Look up the key in a Map; create an empty list the first time.
 *   3. Push the word into the list.
 *   4. Return all lists in Map order.
 * EDGE CASES: empty input, empty string word, one word, repeated words, groups of one.
 * COMPLEXITY: O(n * k log k) time, O(n * k) space.
 */
import assert from "node:assert";

function groupAnagrams(strs) {
  // Brute force idea: compare every word with every group using an anagram check.
  // That is O(n^2 * k). Too slow for big lists.
  //
  // Optimised idea: give every anagram the SAME key and group by that key.

  // STEP 1: key -> words that share the key. A Map keeps insertion order.
  // COMMON MISTAKE: a plain object breaks on keys like "constructor".
  const groups = new Map();

  for (const word of strs) {
    // STEP 2: canonical key = letters sorted. "eat", "tea", "ate" -> "aet".
    // Analogy: scrambled letters become one clean address.
    const key = [...word].sort().join("");

    // STEP 3: create the bucket the first time we see this key.
    if (!groups.has(key)) groups.set(key, []);

    // STEP 4: put the word in its bucket (input order is kept inside a group).
    groups.get(key).push(word);
  }

  // STEP 5: only the buckets matter, the keys were just labels.
  // INTERVIEW TIP: mention the letter count key (26 numbers) for O(k) per word.
  return [...groups.values()];
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]);
assert.deepStrictEqual(r1, [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]], "1. classic");
console.log("1. classic:", JSON.stringify(r1));

const r2 = groupAnagrams([""]);
assert.deepStrictEqual(r2, [[""]], "2. empty string word");
console.log("2. empty string word:", JSON.stringify(r2));

const r3 = groupAnagrams(["a"]);
assert.deepStrictEqual(r3, [["a"]], "3. single word");
console.log("3. single word:", JSON.stringify(r3));

const r4 = groupAnagrams([]);
assert.deepStrictEqual(r4, [], "4. empty list");
console.log("4. empty list:", JSON.stringify(r4));

const r5 = groupAnagrams(["ab", "ba", "ab"]);
assert.deepStrictEqual(r5, [["ab", "ba", "ab"]], "5. duplicates stay");
console.log("5. duplicates stay:", JSON.stringify(r5));

const r6 = groupAnagrams(["abc", "def"]);
assert.deepStrictEqual(r6, [["abc"], ["def"]], "6. no anagrams");
console.log("6. no anagrams:", JSON.stringify(r6));

const r7 = groupAnagrams(["constructor", "ructocntors"]);
assert.deepStrictEqual(r7, [["constructor", "ructocntors"]], "7. prototype-like keys");
console.log("7. prototype-like keys:", JSON.stringify(r7));

const r8 = groupAnagrams(["Ab", "ab"]);
assert.deepStrictEqual(r8, [["Ab"], ["ab"]], "8. case sensitive");
console.log("8. case sensitive:", JSON.stringify(r8));

const r9 = groupAnagrams(["", ""]);
assert.deepStrictEqual(r9, [["", ""]], "9. empty strings together");
console.log("9. empty strings together:", JSON.stringify(r9));

console.log("All checks passed.");
