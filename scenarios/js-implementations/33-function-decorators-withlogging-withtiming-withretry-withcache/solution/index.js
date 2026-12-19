/**
 * WHAT:  Four function decorators (withLogging, withTiming, withRetry,
 *        withCache) and a compose helper. A decorator is a function that takes
 *        a function and returns a wrapped one with extra behaviour.
 *        This is the JavaScript equivalent of Python's @decorator syntax,
 *        which is just sugar for `f = decorator(f)`.
 * WHY:   Shows mastery of higher order functions, closures, `this`, and
 *        sync versus async handling. Decorators power logging, memoization and
 *        resilience in real codebases.
 * HOW:
 *   1. Each decorator returns `function (...args) { ... fn.apply(this, args) ... }`.
 *   2. For promises, do the "after" work when the promise settles.
 *   3. withCache stores results (or promises) in a Map keyed by the arguments.
 *   4. compose applies decorators right to left, like stacked @decorators.
 * EDGE CASES: async functions, errors, rejected promises must not stay cached,
 *   `this` must pass through, original function stays untouched.
 * COMPLEXITY: wrappers add O(1) per call (cache lookup is O(size of the key)).
 */
const assert = require("node:assert");

const isPromise = (value) => value && typeof value.then === "function";
const show = (args) => args.map((a) => JSON.stringify(a)).join(",");

// STEP 1: withLogging. Analogy: a security camera pointed at the door; people
// still walk through exactly as before, but every pass is recorded.
function withLogging(fn, { logger = console.log, name = fn.name || "anonymous" } = {}) {
  return function (...args) {
    const onOk = (result) => {
      logger(`${name}(${show(args)}) -> ${JSON.stringify(result)}`);
      return result;
    };
    const onFail = (err) => {
      logger(`${name}(${show(args)}) threw ${err.message}`);
      throw err; // COMMON MISTAKE: swallowing the error. A decorator must not change outcomes.
    };
    try {
      // `apply(this, args)` forwards `this`. That is why this is not an arrow function.
      const result = fn.apply(this, args);
      // STEP 2: async? Log when the promise settles, and return the chained promise.
      return isPromise(result) ? result.then(onOk, onFail) : onOk(result);
    } catch (err) {
      return onFail(err); // sync throw
    }
  };
}

// STEP 3: withTiming. `now` and `logger` are injected so tests are deterministic.
function withTiming(fn, { logger = console.log, now = () => performance.now() } = {}) {
  const label = fn.name || "anonymous";
  return function (...args) {
    const start = now();
    const finish = () => logger(`${label} took ${(now() - start).toFixed(2)} ms`);
    let result;
    try {
      result = fn.apply(this, args);
    } catch (err) {
      finish(); // still report the time when it throws
      throw err;
    }
    if (isPromise(result)) {
      // INTERVIEW TIP: for promises measure until it SETTLES, not until it returns.
      return result.finally(finish);
    }
    finish();
    return result;
  };
}

// STEP 4: withRetry. Always async, because waiting for a retry needs a promise.
function withRetry(fn, { retries = 2 } = {}) {
  return async function (...args) {
    let lastError;
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        return await fn.apply(this, args);
      } catch (err) {
        lastError = err; // remember it, then try again
      }
    }
    throw lastError; // out of attempts: surface the LAST error
  };
}

// STEP 5: withCache (memoization). Analogy: writing answers on a cheat sheet.
function withCache(fn, { key = (args) => JSON.stringify(args) } = {}) {
  const cache = new Map();
  return function (...args) {
    const k = key(args);
    if (cache.has(k)) return cache.get(k);
    const result = fn.apply(this, args);
    cache.set(k, result);
    if (isPromise(result)) {
      // COMMON MISTAKE: caching a rejected promise forever. Evict it on failure.
      // We cache the promise itself so parallel callers share one request.
      result.catch(() => cache.delete(k));
    }
    return result;
  };
}

// STEP 6: compose. compose(a, b)(fn) === a(b(fn)), like stacking @a over @b in Python.
function compose(...decorators) {
  return (fn) => decorators.reduceRight((wrapped, decorate) => decorate(wrapped), fn);
}

// ---- demo and checks ----
async function main() {
  // withCache
  let runs = 0;
  const slowAdd = (a, b) => {
    runs++;
    return a + b;
  };
  const cached = withCache(slowAdd);
  cached(1, 2);
  assert.strictEqual(cached(1, 2), 3);
  assert.strictEqual(runs, 1);
  cached(2, 1); // different arguments: a new run
  assert.strictEqual(runs, 2);
  console.log("1. cached result:", cached(1, 2), "| runs:", runs);

  // withLogging (sync)
  const logs = [];
  const logger = (m) => logs.push(m);
  const add = (a, b) => a + b;
  assert.strictEqual(withLogging(add, { logger, name: "add" })(2, 3), 5);
  assert.deepStrictEqual(logs, ["add(2,3) -> 5"]);
  console.log("2. logged result: 5");
  console.log("3. log lines:", logs.join(" / "));

  // withLogging: errors are logged and rethrown; async is awaited
  logs.length = 0;
  assert.throws(() => withLogging(() => { throw new Error("bad"); }, { logger, name: "boom" })(1), { message: "bad" });
  assert.strictEqual(await withLogging(async (x) => x * 2, { logger, name: "double" })(4), 8);
  assert.deepStrictEqual(logs, ["boom(1) threw bad", "double(4) -> 8"]);
  console.log("4. error and async logs:", logs.join(" / "));

  // withTiming: do not assert exact durations, only result and one log line
  const timeLogs = [];
  let clock = 0;
  const timed = withTiming(function work(n) { return n + 1; }, { logger: (m) => timeLogs.push(m), now: () => (clock += 5) });
  assert.strictEqual(timed(1), 2);
  assert.strictEqual(timeLogs.length, 1);
  assert.ok(timeLogs[0].startsWith("work took "), timeLogs[0]);
  const asyncTimed = withTiming(async function later() { return "done"; }, { logger: (m) => timeLogs.push(m) });
  assert.strictEqual(await asyncTimed(), "done");
  assert.strictEqual(timeLogs.length, 2);
  console.log("5. timing result 2, log lines:", timeLogs.length);

  // withRetry
  let attempts = 0;
  const flaky = async () => {
    attempts++;
    if (attempts < 3) throw new Error("fail " + attempts);
    return "ok";
  };
  assert.strictEqual(await withRetry(flaky, { retries: 2 })(), "ok");
  assert.strictEqual(attempts, 3);
  console.log("6. retry result: ok | attempts:", attempts);

  attempts = 0;
  await assert.rejects(withRetry(async () => { attempts++; throw new Error("nope " + attempts); }, { retries: 1 })(), { message: "nope 2" });
  console.log("7. retry gives up with the last error: nope", attempts);

  // withCache on async: a rejection must not stay cached
  let calls = 0;
  const unstable = async () => {
    calls++;
    if (calls === 1) throw new Error("first fails");
    return "recovered";
  };
  const cachedAsync = withCache(unstable);
  await assert.rejects(cachedAsync(), { message: "first fails" });
  await new Promise((r) => setTimeout(r, 0)); // let the eviction handler run
  assert.strictEqual(await cachedAsync(), "recovered");
  assert.strictEqual(await cachedAsync(), "recovered");
  assert.strictEqual(calls, 2);
  console.log("8. rejection not cached, calls:", calls);

  // compose and `this`
  const order = [];
  const tag = (label) => (fn) => function (...args) {
    order.push(label);
    return fn.apply(this, args);
  };
  const stacked = compose(tag("outer"), tag("inner"))(function () { return this.v; });
  assert.strictEqual(stacked.call({ v: 7 }), 7);
  assert.deepStrictEqual(order, ["outer", "inner"]);
  console.log("9. compose order and this:", order.join(" > "), "| this.v = 7");
}
main();
