/**
 * WHAT:  isPalindrome(str) checks if a string reads the same both ways, ignoring case and punctuation.
 * WHY:   Tests two pointers, string cleaning and thinking about edge cases like empty input.
 * HOW:
 *   1. Put one pointer at the start and one at the end.
 *   2. Move each pointer past characters that are not letters or digits.
 *   3. Compare the lower cased characters. A mismatch means false.
 *   4. If the pointers cross without a mismatch, return true.
 * EDGE CASES: empty string, only punctuation, mixed case, digits, accented letters.
 * COMPLEXITY: O(n) time, O(1) extra space.
 */
import assert from "node:assert";

// Only letters and digits count. The "u" flag makes \p{L} work for any language.
function isAlphaNumeric(char) {
  return /[\p{L}\p{N}]/u.test(char);
}

function isPalindrome(str) {
  // Brute force idea: clean the string, reverse a copy, compare both.
  // That works but uses O(n) extra memory.
  //
  // Optimised idea: two pointers on the original string, O(1) memory.

  // STEP 1: pointers at both ends.
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    // STEP 2: skip junk on the left and on the right.
    // COMMON MISTAKE: forgetting the "left < right" guard inside these loops.
    while (left < right && !isAlphaNumeric(str[left])) left++;
    while (left < right && !isAlphaNumeric(str[right])) right--;

    // STEP 3: compare in lower case, return early on a mismatch.
    if (str[left].toLowerCase() !== str[right].toLowerCase()) {
      return false;
    }

    // STEP 4: move inwards.
    left++;
    right--;
  }

  // INTERVIEW TIP: reaching here also covers "", " " and a single character.
  return true;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = isPalindrome("A man, a plan, a canal: Panama");
assert.deepStrictEqual(r1, true, "1. classic sentence");
console.log("1. classic sentence:", JSON.stringify(r1));

const r2 = isPalindrome("race a car");
assert.deepStrictEqual(r2, false, "2. not a palindrome");
console.log("2. not a palindrome:", JSON.stringify(r2));

const r3 = isPalindrome("");
assert.deepStrictEqual(r3, true, "3. empty string");
console.log("3. empty string:", JSON.stringify(r3));

const r4 = isPalindrome(" ");
assert.deepStrictEqual(r4, true, "4. only a space");
console.log("4. only a space:", JSON.stringify(r4));

const r5 = isPalindrome("0P");
assert.deepStrictEqual(r5, false, "5. digit vs letter");
console.log("5. digit vs letter:", JSON.stringify(r5));

const r6 = isPalindrome("a");
assert.deepStrictEqual(r6, true, "6. single char");
console.log("6. single char:", JSON.stringify(r6));

const r7 = isPalindrome("No 'x' in Nixon");
assert.deepStrictEqual(r7, true, "7. quote and case");
console.log("7. quote and case:", JSON.stringify(r7));

const r8 = isPalindrome("ab");
assert.deepStrictEqual(r8, false, "8. two different chars");
console.log("8. two different chars:", JSON.stringify(r8));

const r9 = isPalindrome("Éé");
assert.deepStrictEqual(r9, true, "9. accented letters");
console.log("9. accented letters:", JSON.stringify(r9));

const r10 = isPalindrome(".,!");
assert.deepStrictEqual(r10, true, "10. only punctuation");
console.log("10. only punctuation:", JSON.stringify(r10));

console.log("All checks passed.");
