/**
 * WHAT:  memoize(fn, resolver) caches results per set of arguments.
 * WHY:   Tests closures, Map, cache keys, and awareness of pure functions and memory.
 * HOW:
 *   1. A Map lives in the closure of the returned function.
 *   2. Build a key (custom resolver, or JSON.stringify of the args).
 *   3. If the key exists return the cached value, otherwise call fn and store it.
 * EDGE CASES: cached falsy / undefined results, thrown errors are not cached, `this`, clear().
 * COMPLEXITY: O(1) lookup per call (plus the cost of building the key), O(n) memory.
 */
import assert from "node:assert";

function memoize(fn, resolver) {
  // STEP 1: the cache. Closure = a backpack that keeps the cache alive between calls.
  const cache = new Map();

  function memoized(...args) {
    // STEP 2: build the key. A resolver lets callers pick a better key.
    const key = resolver ? resolver.apply(this, args) : JSON.stringify(args);

    // STEP 3: `has`, not `get(...) !== undefined`, so undefined / 0 / false are cached.
    // COMMON MISTAKE: `if (cache[key])` breaks for falsy results.
    if (cache.has(key)) return cache.get(key);

    // STEP 4: compute. If fn throws we never reach `set`, so errors are not cached.
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  }

  memoized.cache = cache;
  memoized.clear = () => cache.clear();
  return memoized;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: say "only for pure functions" and "the cache can grow forever".
function main() {
  let runs = 0;
  const square = memoize((n) => {
    runs++;
    return n * n;
  });

  console.log("1. square(4):", square(4));
  assert.strictEqual(square(4), 16);
  console.log("2. runs after two calls with 4:", runs);
  assert.strictEqual(runs, 1);
  assert.strictEqual(square(5), 25);
  assert.strictEqual(runs, 2);

  square.clear();
  square(4);
  console.log("3. runs after clear():", runs);
  assert.strictEqual(runs, 3);

  // Several arguments: order matters.
  let sumRuns = 0;
  const sub = memoize((a, b) => {
    sumRuns++;
    return a - b;
  });
  sub(5, 3);
  sub(5, 3);
  sub(3, 5);
  console.log("4. multi-arg runs (expect 2):", sumRuns);
  assert.strictEqual(sumRuns, 2);

  // Falsy and undefined results are cached too.
  let undefRuns = 0;
  const nothing = memoize(() => {
    undefRuns++;
    return undefined;
  });
  nothing();
  nothing();
  const zero = memoize(() => {
    undefRuns++;
    return 0;
  });
  zero();
  zero();
  console.log("5. falsy results cached, runs (expect 2):", undefRuns);
  assert.strictEqual(undefRuns, 2);

  // Errors are not cached.
  let attempts = 0;
  const flaky = memoize(() => {
    attempts++;
    if (attempts === 1) throw new Error("first call fails");
    return "ok";
  });
  assert.throws(() => flaky(), /first call fails/);
  console.log("6. retry after an error:", flaky());
  assert.strictEqual(flaky(), "ok");
  assert.strictEqual(attempts, 2);

  // Custom resolver: objects with the same id share one entry.
  let userRuns = 0;
  const label = memoize(
    (user) => {
      userRuns++;
      return `user-${user.id}`;
    },
    (user) => user.id
  );
  label({ id: 1, noise: "a" });
  label({ id: 1, noise: "b" });
  console.log("7. resolver shares entries, runs (expect 1):", userRuns);
  assert.strictEqual(userRuns, 1);

  // Recursive memoized function: must call the memoized version.
  let fibRuns = 0;
  const fib = memoize((n) => {
    fibRuns++;
    return n < 2 ? n : fib(n - 1) + fib(n - 2);
  });
  console.log("8. fib(40):", fib(40), "real runs:", fibRuns);
  assert.strictEqual(fib(40), 102334155);
  assert.strictEqual(fibRuns, 41);

  // `this` is passed through.
  const calc = {
    factor: 3,
    times: memoize(function (n) {
      return n * this.factor;
    }),
  };
  console.log("9. this is kept:", calc.times(4));
  assert.strictEqual(calc.times(4), 12);
  assert.ok(calc.times.cache instanceof Map);
}

main();
console.log("All memoize checks passed");
