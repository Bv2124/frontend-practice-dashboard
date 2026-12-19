/**
 * WHAT:  isPrime(n) for one number and primesUpTo(n) for every prime <= n.
 * WHY:   Interviewers check that you know "sqrt n" and can name the sieve.
 *        It also shows if you can improve a brute force step by step.
 * HOW:
 *   1. Brute force: try every divisor from 2 to n - 1 -> O(n).
 *   2. Better: factors come in pairs, so stop at sqrt(n) -> O(sqrt n).
 *   3. Sieve: mark multiples of each prime as composite, starting at p * p.
 *   4. Whatever is never marked is prime.
 * EDGE CASES: 0, 1, 2, negatives, decimals, perfect squares (49), big primes.
 * COMPLEXITY: isPrime O(sqrt n) time, O(1) space.
 *             primesUpTo O(n log log n) time, O(n) space.
 */
import assert from "node:assert";

function isPrime(n) {
  // STEP 1: reject everything that cannot be prime.
  if (!Number.isInteger(n) || n < 2) return false;

  // STEP 2: 2 and 3 are prime. Any other multiple of 2 or 3 is not.
  if (n < 4) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;

  // STEP 3: test candidates of the form 6k - 1 and 6k + 1 up to sqrt(n).
  // Every prime above 3 has that form. `i * i <= n` avoids calling Math.sqrt.
  // COMMON MISTAKE: looping to n (or n / 2) makes this O(n) instead of O(sqrt n).
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

function primesUpTo(n) {
  if (!Number.isInteger(n) || n < 2) return [];

  // STEP 4: flags[i] === 1 means "i is still a prime candidate".
  // Analogy: a strainer. Each prime shakes out all of its multiples.
  const flags = new Uint8Array(n + 1).fill(1);
  flags[0] = 0;
  flags[1] = 0;

  // STEP 5: only primes up to sqrt(n) need to cross out multiples.
  for (let p = 2; p * p <= n; p++) {
    if (flags[p] === 0) continue; // p is composite, its multiples are already gone
    // INTERVIEW TIP: start at p * p, smaller multiples were removed by smaller primes.
    for (let multiple = p * p; multiple <= n; multiple += p) {
      flags[multiple] = 0;
    }
  }

  // STEP 6: collect the survivors.
  const primes = [];
  for (let i = 2; i <= n; i++) {
    if (flags[i] === 1) primes.push(i);
  }
  return primes;
}

// ---------- demo and checks ----------
console.log("1. isPrime(1):", isPrime(1));
console.log("2. isPrime(2):", isPrime(2));
console.log("3. isPrime(97):", isPrime(97));
console.log("4. isPrime(100):", isPrime(100));
console.log("5. isPrime(1000000007):", isPrime(1000000007));
console.log("6. primesUpTo(30):", JSON.stringify(primesUpTo(30)));
console.log("7. primes below 100000:", primesUpTo(100000).length);

assert.strictEqual(isPrime(0), false);
assert.strictEqual(isPrime(1), false);
assert.strictEqual(isPrime(-7), false);
assert.strictEqual(isPrime(2.5), false);
assert.strictEqual(isPrime(2), true);
assert.strictEqual(isPrime(3), true);
assert.strictEqual(isPrime(4), false);
assert.strictEqual(isPrime(25), false); // 5 * 5, a perfect square
assert.strictEqual(isPrime(49), false); // 7 * 7
assert.strictEqual(isPrime(97), true);
assert.strictEqual(isPrime(100), false);
assert.strictEqual(isPrime(7919), true); // the 1000th prime
assert.strictEqual(isPrime(7917), false);
assert.strictEqual(isPrime(1000000007), true);
assert.strictEqual(isPrime(1000000007 * 3), false);

assert.deepStrictEqual(primesUpTo(-5), []);
assert.deepStrictEqual(primesUpTo(0), []);
assert.deepStrictEqual(primesUpTo(1), []);
assert.deepStrictEqual(primesUpTo(2), [2]);
assert.deepStrictEqual(primesUpTo(10), [2, 3, 5, 7]);
assert.deepStrictEqual(primesUpTo(30), [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
assert.strictEqual(primesUpTo(100).length, 25);
assert.strictEqual(primesUpTo(100000).length, 9592);

// Both functions must agree with each other for every n up to 2000.
const sieve = new Set(primesUpTo(2000));
for (let n = 0; n <= 2000; n++) {
  assert.strictEqual(isPrime(n), sieve.has(n), `isPrime and sieve disagree at ${n}`);
}

console.log("8. all checks passed");
