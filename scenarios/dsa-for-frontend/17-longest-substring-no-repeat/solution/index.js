/**
 * WHAT:  lengthOfLongestSubstring(s) returns the longest run of characters with no repeats.
 * WHY:   The standard sliding window question. It checks pointer discipline and edge cases.
 * HOW:
 *   1. left = 0, best = 0, Map of last index per character.
 *   2. For each right: if the character was seen inside the window, move left past it.
 *   3. Save the character's index and update best with the window size.
 *   4. Return best.
 * EDGE CASES: empty string, one character, all equal, repeat outside the window (abba), spaces.
 * COMPLEXITY: O(n) time, O(k) space.
 */
import assert from "node:assert";

function lengthOfLongestSubstring(s) {
  // Brute force idea: for every start index extend to the right with a Set until
  // a repeat appears. O(n^2) time.
  //
  // Optimised idea: a sliding window that never looks back.

  // STEP 1: window is s[left..right]. lastSeen remembers where each char was.
  const lastSeen = new Map();
  let left = 0;
  let best = 0;

  // STEP 2: grow the window one character at a time.
  for (let right = 0; right < s.length; right++) {
    const char = s[right];

    // STEP 3: if this char is already INSIDE the window, shrink from the left.
    // COMMON MISTAKE: "left = lastSeen.get(char) + 1" can move left backwards.
    // Example "abba": at the last "a", its old index 0 is outside the window.
    if (lastSeen.has(char)) {
      left = Math.max(left, lastSeen.get(char) + 1);
    }

    // STEP 4: remember the newest position of this char.
    lastSeen.set(char, right);

    // STEP 5: size of the current valid window = right - left + 1.
    best = Math.max(best, right - left + 1);
  }

  // INTERVIEW TIP: say "both pointers only move forward, so it is linear".
  return best;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = lengthOfLongestSubstring("abcabcbb");
assert.deepStrictEqual(r1, 3, "1. abcabcbb");
console.log("1. abcabcbb:", JSON.stringify(r1));

const r2 = lengthOfLongestSubstring("bbbbb");
assert.deepStrictEqual(r2, 1, "2. all the same");
console.log("2. all the same:", JSON.stringify(r2));

const r3 = lengthOfLongestSubstring("pwwkew");
assert.deepStrictEqual(r3, 3, "3. pwwkew");
console.log("3. pwwkew:", JSON.stringify(r3));

const r4 = lengthOfLongestSubstring("");
assert.deepStrictEqual(r4, 0, "4. empty string");
console.log("4. empty string:", JSON.stringify(r4));

const r5 = lengthOfLongestSubstring(" ");
assert.deepStrictEqual(r5, 1, "5. single space");
console.log("5. single space:", JSON.stringify(r5));

const r6 = lengthOfLongestSubstring("abba");
assert.deepStrictEqual(r6, 2, "6. abba trap");
console.log("6. abba trap:", JSON.stringify(r6));

const r7 = lengthOfLongestSubstring("dvdf");
assert.deepStrictEqual(r7, 3, "7. dvdf");
console.log("7. dvdf:", JSON.stringify(r7));

const r8 = lengthOfLongestSubstring("a");
assert.deepStrictEqual(r8, 1, "8. single char");
console.log("8. single char:", JSON.stringify(r8));

const r9 = lengthOfLongestSubstring("tmmzuxt");
assert.deepStrictEqual(r9, 5, "9. tmmzuxt");
console.log("9. tmmzuxt:", JSON.stringify(r9));

const r10 = lengthOfLongestSubstring("abcdef");
assert.deepStrictEqual(r10, 6, "10. all unique");
console.log("10. all unique:", JSON.stringify(r10));

const r11 = lengthOfLongestSubstring("aAaA");
assert.deepStrictEqual(r11, 2, "11. case sensitive");
console.log("11. case sensitive:", JSON.stringify(r11));

console.log("All checks passed.");
