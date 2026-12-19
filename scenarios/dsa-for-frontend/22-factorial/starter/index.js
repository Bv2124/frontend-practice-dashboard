/**
 * Implement factorial(n) (Number) and factorialBig(n) (BigInt) with a loop.
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function factorial(n) {
  // TODO: throw RangeError for negative n and TypeError for non integers.
  // TODO: start result at 1 and multiply it by every integer from 2 to n.
  return undefined;
}

function factorialBig(n) {
  // TODO: same idea, but use BigInt so the result stays exact (1n, BigInt(i)).
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. factorial(0) (expect 1):", factorial(0));
console.log("2. factorial(5) (expect 120):", factorial(5));
console.log("3. factorial(10) (expect 3628800):", factorial(10));
console.log("4. factorial(20) (expect 2432902008176640000):", factorial(20));
console.log("5. factorialBig(25) (expect 15511210043330985984000000n):", factorialBig(25));
try {
  factorial(-3);
  console.log("6. factorial(-3) did not throw (expect RangeError)");
} catch (error) {
  console.log("6. factorial(-3) threw:", error.name);
}
