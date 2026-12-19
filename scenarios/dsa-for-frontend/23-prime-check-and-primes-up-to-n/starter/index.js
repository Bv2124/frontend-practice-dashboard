/**
 * Implement isPrime(n) and primesUpTo(n).
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function isPrime(n) {
  // TODO: handle n < 2, 2, 3, even numbers first.
  // TODO: try odd divisors while i * i <= n. Return false if one divides n.
  return undefined;
}

function primesUpTo(n) {
  // TODO: make a Uint8Array of flags (1 = still prime) with indexes 0..n.
  // TODO: for each p with p * p <= n that is still prime, clear p*p, p*p+p, ...
  // TODO: collect every index >= 2 whose flag is still 1.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. isPrime(1) (expect false):", isPrime(1));
console.log("2. isPrime(2) (expect true):", isPrime(2));
console.log("3. isPrime(97) (expect true):", isPrime(97));
console.log("4. isPrime(100) (expect false):", isPrime(100));
console.log("5. isPrime(1000000007) (expect true):", isPrime(1000000007));
console.log("6. primesUpTo(30) (expect 2,3,5,...,29):", JSON.stringify(primesUpTo(30)));
console.log("7. primesUpTo(1) (expect []):", JSON.stringify(primesUpTo(1)));
