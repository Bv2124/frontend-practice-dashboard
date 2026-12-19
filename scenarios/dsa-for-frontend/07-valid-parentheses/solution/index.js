/**
 * WHAT:  isValid(s) checks that brackets in s are balanced and correctly nested.
 * WHY:   The standard stack question. Also a real-world idea behind parsers and linters.
 * HOW:
 *   1. Map each closing bracket to its opening bracket.
 *   2. Push openers onto a stack.
 *   3. For a closer, pop the stack and compare. Mismatch or empty stack means false.
 *   4. After the loop the stack must be empty.
 * EDGE CASES: empty string, only closers, only openers, wrong type, wrong order, other characters.
 * COMPLEXITY: O(n) time, O(n) space.
 */
import assert from "node:assert";

function isValid(s) {
  // Brute force idea: keep deleting "()", "[]" and "{}" pairs from the string
  // until nothing changes. If the string is empty, it was valid. O(n^2).
  //
  // Optimised idea: a stack, O(n).

  // STEP 1: closing bracket -> the opener it needs.
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const openers = new Set(["(", "[", "{"]);

  // STEP 2: the stack holds openers that are still waiting to be closed.
  const stack = [];

  for (const char of s) {
    if (openers.has(char)) {
      // STEP 3: remember the opener. Analogy: put a plate on the pile.
      stack.push(char);
    } else if (char in pairs) {
      // STEP 4: a closer must match the plate on top of the pile.
      // COMMON MISTAKE: popping from an empty stack. pop() gives undefined, which
      // happens to fail the comparison, but say it out loud so it is clear.
      const top = stack.pop();
      if (top !== pairs[char]) return false;
    }
    // Any other character is ignored.
  }

  // STEP 5: leftover openers mean something was never closed.
  // INTERVIEW TIP: "((" is a good example of why this final check matters.
  return stack.length === 0;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = isValid("()");
assert.deepStrictEqual(r1, true, "1. simple pair");
console.log("1. simple pair:", JSON.stringify(r1));

const r2 = isValid("()[]{}");
assert.deepStrictEqual(r2, true, "2. three types");
console.log("2. three types:", JSON.stringify(r2));

const r3 = isValid("{[]}");
assert.deepStrictEqual(r3, true, "3. nested");
console.log("3. nested:", JSON.stringify(r3));

const r4 = isValid("(]");
assert.deepStrictEqual(r4, false, "4. wrong type");
console.log("4. wrong type:", JSON.stringify(r4));

const r5 = isValid("([)]");
assert.deepStrictEqual(r5, false, "5. wrong order");
console.log("5. wrong order:", JSON.stringify(r5));

const r6 = isValid("");
assert.deepStrictEqual(r6, true, "6. empty string");
console.log("6. empty string:", JSON.stringify(r6));

const r7 = isValid("(");
assert.deepStrictEqual(r7, false, "7. only an opener");
console.log("7. only an opener:", JSON.stringify(r7));

const r8 = isValid(")");
assert.deepStrictEqual(r8, false, "8. only a closer");
console.log("8. only a closer:", JSON.stringify(r8));

const r9 = isValid("((");
assert.deepStrictEqual(r9, false, "9. two openers");
console.log("9. two openers:", JSON.stringify(r9));

const r10 = isValid("(a[b]c)");
assert.deepStrictEqual(r10, true, "10. other characters ignored");
console.log("10. other characters ignored:", JSON.stringify(r10));

const r11 = isValid(")(");
assert.deepStrictEqual(r11, false, "11. closer first");
console.log("11. closer first:", JSON.stringify(r11));

console.log("All checks passed.");
