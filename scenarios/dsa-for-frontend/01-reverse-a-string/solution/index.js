/**
 * WHAT:  reverseString(str) returns the characters of str in reverse order.
 * WHY:   A warm up that tests immutability, loops, two pointers and (for strong candidates) unicode.
 * HOW:
 *   1. Turn the string into an array of code points with the spread operator.
 *   2. Use two pointers (left, right) and swap while left < right.
 *   3. Join the array back into a new string.
 * EDGE CASES: empty string, one character, spaces, emoji (surrogate pairs).
 * COMPLEXITY: O(n) time, O(n) space.
 */
import assert from "node:assert";

function reverseString(str) {
  // Brute force idea: loop from the last index to 0 and append each character
  // to a new string. Works, but it still breaks emoji if you index by position.
  //
  // Optimised idea: two pointers swapping inside an array of code points.

  // STEP 1: split by CODE POINT, not by code unit.
  // COMMON MISTAKE: str.split("") cuts an emoji into two broken halves.
  const chars = [...str];

  // STEP 2: two pointers start at both ends.
  let left = 0;
  let right = chars.length - 1;

  // STEP 3: swap and move inwards until the pointers meet.
  // Analogy: two people at opposite ends of a row swapping seats.
  while (left < right) {
    const temp = chars[left];
    chars[left] = chars[right];
    chars[right] = temp;
    left++;
    right--;
  }

  // STEP 4: build the new string (the original string is untouched).
  // INTERVIEW TIP: say that strings are immutable, so a copy is unavoidable.
  return chars.join("");
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = reverseString("hello");
assert.deepStrictEqual(r1, "olleh", "1. hello");
console.log("1. hello:", JSON.stringify(r1));

const r2 = reverseString("abc def");
assert.deepStrictEqual(r2, "fed cba", "2. with spaces");
console.log("2. with spaces:", JSON.stringify(r2));

const r3 = reverseString("");
assert.deepStrictEqual(r3, "", "3. empty string");
console.log("3. empty string:", JSON.stringify(r3));

const r4 = reverseString("a");
assert.deepStrictEqual(r4, "a", "4. single char");
console.log("4. single char:", JSON.stringify(r4));

const r5 = reverseString("a😀b");
assert.deepStrictEqual(r5, "b😀a", "5. emoji stays intact");
console.log("5. emoji stays intact:", JSON.stringify(r5));

const r6 = reverseString("madam");
assert.deepStrictEqual(r6, "madam", "6. palindrome");
console.log("6. palindrome:", JSON.stringify(r6));

const r7 = reverseString("ab");
assert.deepStrictEqual(r7, "ba", "7. even length");
console.log("7. even length:", JSON.stringify(r7));

console.log("All checks passed.");
