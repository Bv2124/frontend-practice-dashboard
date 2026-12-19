/**
 * WHAT:  factorial(n) as a Number and factorialBig(n) as a BigInt.
 * WHY:   A warm-up that checks loops, base cases, input validation and
 *        whether you know the limits of JavaScript numbers.
 * HOW:
 *   1. Validate n (integer, not negative).
 *   2. Start result = 1 (0! and 1! need no work).
 *   3. Multiply by 2, 3, ..., n.
 *   4. For huge n switch the same loop to BigInt.
 * EDGE CASES: 0, 1, negative, decimal, n above 18 (precision), n above 170 (Infinity).
 * COMPLEXITY: O(n) time, O(1) space (BigInt digits grow, but we keep one value).
 */
import assert from "node:assert";

// Recursive idea (shorter, but O(n) stack): n <= 1 ? 1 : n * factorial(n - 1)

function assertValid(n) {
  // STEP 1: factorial is only defined for whole numbers >= 0.
  if (!Number.isInteger(n)) {
    throw new TypeError("n must be an integer");
  }
  if (n < 0) {
    throw new RangeError("n must be >= 0");
  }
}

function factorial(n) {
  assertValid(n);

  // STEP 2: the accumulator starts at 1.
  // COMMON MISTAKE: starting at 0 makes every answer 0.
  let result = 1;

  // STEP 3: multiply in 2..n. For n = 0 or 1 the loop body never runs.
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function factorialBig(n) {
  assertValid(n);

  // STEP 4: identical loop, but every number is a BigInt (suffix n).
  // INTERVIEW TIP: BigInt and Number cannot be mixed, convert with BigInt(i).
  let result = 1n;
  for (let i = 2; i <= n; i++) {
    result *= BigInt(i);
  }
  return result;
}

// ---------- demo and checks ----------
console.log("1. factorial(0):", factorial(0));
console.log("2. factorial(5):", factorial(5));
console.log("3. factorial(10):", factorial(10));
console.log("4. factorial(20):", factorial(20));
console.log("5. factorialBig(25):", factorialBig(25));
console.log("6. factorial(171) is Infinity:", factorial(171));

assert.strictEqual(factorial(0), 1);
assert.strictEqual(factorial(1), 1);
assert.strictEqual(factorial(2), 2);
assert.strictEqual(factorial(5), 120);
assert.strictEqual(factorial(10), 3628800);
assert.strictEqual(factorial(20), 2432902008176640000);
assert.strictEqual(factorial(171), Infinity);
assert.strictEqual(factorialBig(0), 1n);
assert.strictEqual(factorialBig(5), 120n);
assert.strictEqual(factorialBig(25), 15511210043330985984000000n);
assert.strictEqual(factorialBig(30), 265252859812191058636308480000000n);
// BigInt and Number agree while Number is still exact.
assert.strictEqual(BigInt(factorial(15)), factorialBig(15));

// EDGE CASES
assert.throws(() => factorial(-3), RangeError);
assert.throws(() => factorialBig(-1), RangeError);
assert.throws(() => factorial(2.5), TypeError);
assert.throws(() => factorial("5"), TypeError);

console.log("7. all checks passed");
