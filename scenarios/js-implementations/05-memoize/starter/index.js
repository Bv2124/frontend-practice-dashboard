/**
 * Implement memoize(fn, resolver). Read question.md for the rules.
 */

function memoize(fn, resolver) {
  // TODO: create a Map cache in the closure.
  // TODO: return a function that builds a key (resolver or JSON.stringify of the args).
  // TODO: return the cached value if the key exists, otherwise call fn, store and return.
  // TODO: expose .cache and .clear() on the returned function.
}

// ---------- demo (do not change) ----------
function main() {
  let runs = 0;
  const square = memoize((n) => {
    runs++;
    return n * n;
  });

  console.log("1. square(4) (expect 16):", square(4));
  console.log("2. square(4) again, runs so far (expect 1):", runs);
  console.log("3. square(5) (expect 25):", square(5), "runs (expect 2):", runs);

  square.clear();
  square(4);
  console.log("4. after clear, runs (expect 3):", runs);

  const fib = memoize((n) => (n < 2 ? n : fib(n - 1) + fib(n - 2)));
  console.log("5. fib(40) (expect 102334155):", fib(40));
}

try {
  main();
} catch (error) {
  console.log("Not working yet:", error.message);
}
