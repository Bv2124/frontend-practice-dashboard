/**
 * WHAT:  fizzBuzz(n) returns the FizzBuzz sequence for 1 to n as an array of strings.
 * WHY:   The classic screening question: it filters out people who cannot write a loop and an if.
 * HOW:
 *   1. Loop i from 1 to n.
 *   2. Build a string: add Fizz when i % 3 is 0 and Buzz when i % 5 is 0.
 *   3. If the string is empty, use String(i).
 *   4. Push the result and return the array.
 * EDGE CASES: n = 0, n = 1, negative n, multiples of 15, numbers like 10 and 9.
 * COMPLEXITY: O(n) time, O(n) space.
 */
import assert from "node:assert";

function fizzBuzz(n) {
  // Common first version: an if / else if chain that checks 15 first, then 3,
  // then 5. It works, but every new rule needs a new combined branch.
  //
  // Version used here: build the word piece by piece. 15 works automatically.

  const result = [];

  // STEP 1: start at 1, not 0 (0 is divisible by everything).
  // For n < 1 the loop does not run and we return [].
  for (let i = 1; i <= n; i++) {
    // STEP 2: collect the words that apply.
    // COMMON MISTAKE: checking "i % 3" before "i % 15" turns 15 into just "Fizz".
    let word = "";
    if (i % 3 === 0) word += "Fizz";
    if (i % 5 === 0) word += "Buzz";

    // STEP 3: no word means we show the number, as a STRING.
    result.push(word || String(i));
  }

  // INTERVIEW TIP: say how you would add a "Bazz" rule for 7 (one more line).
  return result;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: before you say "done", walk through a normal case, an empty
// input and a one element input out loud. Interviewers love that habit.
const r1 = fizzBuzz(0);
assert.deepStrictEqual(r1, [], "1. n = 0");
console.log("1. n = 0:", JSON.stringify(r1));

const r2 = fizzBuzz(1);
assert.deepStrictEqual(r2, ["1"], "2. n = 1");
console.log("2. n = 1:", JSON.stringify(r2));

const r3 = fizzBuzz(3);
assert.deepStrictEqual(r3, ["1", "2", "Fizz"], "3. n = 3");
console.log("3. n = 3:", JSON.stringify(r3));

const r4 = fizzBuzz(5);
assert.deepStrictEqual(r4, ["1", "2", "Fizz", "4", "Buzz"], "4. n = 5");
console.log("4. n = 5:", JSON.stringify(r4));

const r5 = fizzBuzz(-4);
assert.deepStrictEqual(r5, [], "5. negative n");
console.log("5. negative n:", JSON.stringify(r5));

const r6 = fizzBuzz(10);
assert.deepStrictEqual(r6, ["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz"], "6. n = 10");
console.log("6. n = 10:", JSON.stringify(r6));

const r7 = fizzBuzz(15);
assert.deepStrictEqual(r7, ["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz"], "7. n = 15 ends with FizzBuzz");
console.log("7. n = 15 ends with FizzBuzz:", JSON.stringify(r7));

console.log("All checks passed.");
