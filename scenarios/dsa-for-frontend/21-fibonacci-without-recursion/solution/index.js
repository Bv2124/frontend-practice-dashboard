/**
 * WHAT:  fib(n) and fibSeries(count) using loops instead of recursion.
 * WHY:   Interviewers use it to see if you spot overlapping subproblems and
 *        can trade a slow recursive idea for a simple O(n) loop.
 * HOW:
 *   1. Brute force idea: fib(n) = fib(n-1) + fib(n-2) -> about 2^n calls.
 *   2. Notice each value only needs the previous two.
 *   3. Keep `prev` and `curr`, move them forward n times.
 *   4. After n steps `prev` holds F(n).
 * EDGE CASES: n = 0, n = 1, negative n, decimal n, very large n (precision).
 * COMPLEXITY: fib is O(n) time, O(1) space. fibSeries is O(n) time, O(n) space
 *             (the output array itself).
 */
import assert from "node:assert";

// Brute force (for the story only, do NOT use it): O(2^n) time, O(n) stack.
//   function fibSlow(n) { return n < 2 ? n : fibSlow(n - 1) + fibSlow(n - 2); }

function assertValid(n) {
  // STEP 1: reject input that has no meaning for the sequence.
  // COMMON MISTAKE: letting "5" or 1.5 through; the loop would give odd results.
  if (!Number.isInteger(n)) {
    throw new TypeError("n must be an integer");
  }
  if (n < 0) {
    throw new RangeError("n must be >= 0");
  }
}

function fib(n) {
  assertValid(n);

  // STEP 2: two variables are the whole memory. F(0) = 0, F(1) = 1.
  // Analogy: you only remember the last two stairs you stood on.
  let prev = 0;
  let curr = 1;

  // STEP 3: slide the window forward n times.
  // After one step: prev = F(1), curr = F(2). After n steps: prev = F(n).
  for (let i = 0; i < n; i++) {
    [prev, curr] = [curr, prev + curr];
  }

  // INTERVIEW TIP: say "I return prev, not curr, so n = 0 needs no special case".
  return prev;
}

function fibSeries(count) {
  assertValid(count);

  // STEP 4: same idea, but we keep every value we produce.
  const result = [];
  let prev = 0;
  let curr = 1;
  for (let i = 0; i < count; i++) {
    result.push(prev);
    [prev, curr] = [curr, prev + curr];
  }
  return result;
}

// ---------- demo and checks ----------
console.log("1. fib(0):", fib(0));
console.log("2. fib(1):", fib(1));
console.log("3. fib(10):", fib(10));
console.log("4. fib(50):", fib(50));
console.log("5. fibSeries(7):", JSON.stringify(fibSeries(7)));

assert.strictEqual(fib(0), 0);
assert.strictEqual(fib(1), 1);
assert.strictEqual(fib(2), 1);
assert.strictEqual(fib(10), 55);
assert.strictEqual(fib(50), 12586269025);
// Largest n whose result is still exact as a plain Number.
assert.strictEqual(fib(78), 8944394323791464);
assert.deepStrictEqual(fibSeries(7), [0, 1, 1, 2, 3, 5, 8]);
assert.deepStrictEqual(fibSeries(0), []);
assert.deepStrictEqual(fibSeries(1), [0]);
assert.strictEqual(fibSeries(40).length, 40);

// EDGE CASES: invalid input must throw the right error type.
assert.throws(() => fib(-1), RangeError);
assert.throws(() => fib(1.5), TypeError);
assert.throws(() => fib("5"), TypeError);
assert.throws(() => fib(NaN), TypeError);

console.log("6. all checks passed");
