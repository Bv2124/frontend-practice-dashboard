/**
 * WHAT:  sum(1)(2)(3)() returns 6. Each call returns a function until an
 *        empty call asks for the total.
 * WHY:   Tests closures and "a function that returns a function". It is the
 *        usual warm up before generic currying.
 * HOW:
 *   1. next(total) builds a function that captures `total` in its closure.
 *   2. Called with numbers: return next(total + those numbers).
 *   3. Called with nothing: return total (the stop signal).
 * EDGE CASES: sum() is 0, passing 0 must NOT stop the chain, chains are
 *   independent, a reused intermediate function must not accumulate.
 * COMPLEXITY: O(k) for k arguments in total.
 */
const assert = require("node:assert");

function sum(...first) {
  // STEP 1: helper that carries the total. Analogy: a bar tab slip.
  function next(total) {
    // STEP 2: return a function that either continues or finishes.
    return function (...values) {
      // COMMON MISTAKE: `if (!value)` would stop on 0. Check the argument COUNT.
      if (values.length === 0) return total; // STEP 3: the stop signal
      // INTERVIEW TIP: we never mutate `total`; we create a new closure.
      // That is why a reused function like `const a = sum(1)` stays safe.
      return next(total + values.reduce((a, b) => a + b, 0));
    };
  }
  // STEP 4: the first call may already carry numbers. sum() alone gives 0.
  if (first.length === 0) return 0;
  return next(first.reduce((a, b) => a + b, 0));
}

// ---- demo and checks ----
assert.strictEqual(sum(1)(2)(3)(), 6);
console.log("1. chain:", sum(1)(2)(3)());

assert.strictEqual(sum(5)(), 5);
console.log("2. single:", sum(5)());

assert.strictEqual(sum(), 0);
console.log("3. nothing:", sum());

assert.strictEqual(sum(1, 2)(3, 4)(), 10);
console.log("4. several per call:", sum(1, 2)(3, 4)());

assert.strictEqual(sum(-1)(1)(), 0);
assert.strictEqual(sum(0)(0)(7)(), 7); // zero must not end the chain
console.log("5. zero and negatives:", sum(-1)(1)(), sum(0)(0)(7)());

// independent chains, and a reusable intermediate function
const a = sum(1);
assert.strictEqual(a(2)(), 3);
assert.strictEqual(a(10)(), 11);
assert.strictEqual(sum(100)(), 100);
console.log("6. reuse is safe:", a(2)(), a(10)(), sum(100)());
