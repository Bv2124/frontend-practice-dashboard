/**
 * Implement fib(n) and fibSeries(count) WITHOUT recursion.
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function fib(n) {
  // TODO: validate n (negative -> RangeError, not an integer -> TypeError).
  // TODO: keep two variables (prev, curr) and loop n times to move them forward.
  return undefined;
}

function fibSeries(count) {
  // TODO: return the first `count` Fibonacci numbers as an array.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. fib(0) (expect 0):", fib(0));
console.log("2. fib(1) (expect 1):", fib(1));
console.log("3. fib(10) (expect 55):", fib(10));
console.log("4. fib(50) (expect 12586269025):", fib(50));
console.log("5. fibSeries(7) (expect [0,1,1,2,3,5,8]):", JSON.stringify(fibSeries(7)));
try {
  fib(-1);
  console.log("6. fib(-1) did not throw (expect RangeError)");
} catch (error) {
  console.log("6. fib(-1) threw:", error.name);
}
