/**
 * WHAT:  createCachedFetcher(fetcher, options) wraps an async function with request
 *        dedupe (one call for many identical callers) and a TTL memory cache.
 * WHY:   Real UIs ask for the same data from many components. Interviewers check that
 *        you know the difference between caching a PROMISE (in flight) and a VALUE
 *        (settled), that errors must not stick, and that time can be injected.
 * HOW:
 *   1. `cache` holds settled values with an expiry time.
 *   2. `inflight` holds the promise of requests that are still running.
 *   3. get(key): fresh cache hit -> return it. In flight -> return the same promise.
 *      Otherwise start the fetch, remember the promise, store the value on success.
 *   4. After settling, always remove the key from `inflight`.
 * EDGE CASES: error is not cached, expired entry, invalidate during a flight,
 *             different keys do not share a promise.
 * COMPLEXITY: O(1) per get (Map lookups).
 */
const assert = require("node:assert");

// A fake API: resolves after 10 ms, or fails when the key is "bad".
// The `failNext` switch lets a check force one failure for any key.
let apiCalls = 0;
let failNext = false;
function fakeApi(key) {
  apiCalls++;
  const shouldFail = key === "bad" || failNext;
  failNext = false;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error("server error for " + key));
      else resolve({ key, call: apiCalls });
    }, 10);
  });
}

function createCachedFetcher(fetcher, { ttl = 1000, now = Date.now } = {}) {
  // STEP 1: two Maps. Analogy: `inflight` is "the pizza is in the oven, share it",
  // `cache` is "slices already on the counter".
  const inflight = new Map(); // key -> Promise
  const cache = new Map(); // key -> { value, expiresAt }
  const stats = { calls: 0 };

  function get(key) {
    // STEP 2: a fresh cache hit never touches the network.
    const hit = cache.get(key);
    if (hit && now() < hit.expiresAt) {
      return Promise.resolve(hit.value);
    }
    // An expired entry is just removed, then we fetch again.
    if (hit) cache.delete(key);

    // STEP 3: dedupe. Return the SAME promise to every caller that arrives while it runs.
    // INTERVIEW TIP: cache the promise, not the result. The result does not exist yet.
    if (inflight.has(key)) {
      return inflight.get(key);
    }

    // STEP 4: start the real request.
    stats.calls++;
    const promise = Promise.resolve(fetcher(key))
      .then((value) => {
        // Only successes are cached.
        // COMMON MISTAKE: caching the rejected promise makes one blip permanent.
        cache.set(key, { value, expiresAt: now() + ttl });
        return value;
      })
      .finally(() => {
        // STEP 5: whatever happened, the request is no longer in flight.
        // COMMON MISTAKE: forgetting this on the error path blocks the key forever.
        inflight.delete(key);
      });
    inflight.set(key, promise);
    return promise;
  }

  function invalidate(key) {
    cache.delete(key);
  }
  function clear() {
    cache.clear();
  }

  return { get, invalidate, clear, stats: () => ({ ...stats }) };
}

// ---- demo and checks ----
async function main() {
  let time = 0;
  const cached = createCachedFetcher(fakeApi, { ttl: 1000, now: () => time });

  // dedupe: three parallel gets share one request and one result object
  const [a, b, c] = await Promise.all([cached.get("a"), cached.get("a"), cached.get("a")]);
  assert.strictEqual(a, b);
  assert.strictEqual(b, c);
  assert.strictEqual(cached.stats().calls, 1);
  console.log("1. three parallel gets, same object?", a === b && b === c, "calls:", cached.stats().calls);

  // cache hit inside the ttl
  time = 500;
  const again = await cached.get("a");
  assert.strictEqual(again, a);
  assert.strictEqual(cached.stats().calls, 1);
  console.log("2. after 500 ms (cache hit), calls:", cached.stats().calls);

  // expired entry is fetched again
  time = 1500;
  const fresh = await cached.get("a");
  assert.notStrictEqual(fresh, a);
  assert.strictEqual(cached.stats().calls, 2);
  console.log("3. after 1500 ms (expired), calls:", cached.stats().calls);

  // errors are not cached and not stuck in flight
  await assert.rejects(cached.get("bad"), { message: "server error for bad" });
  const before = cached.stats().calls;
  await assert.rejects(cached.get("bad"));
  assert.strictEqual(cached.stats().calls, before + 1);
  console.log("4. error retried, calls:", cached.stats().calls);

  // a failed request recovers on the next call
  failNext = true;
  await assert.rejects(cached.get("c"));
  const recovered = await cached.get("c");
  assert.strictEqual(recovered.key, "c");
  console.log("5. recovered after error:", recovered.key);

  // invalidate forces a new call
  const callsBefore = cached.stats().calls;
  cached.invalidate("c");
  await cached.get("c");
  assert.strictEqual(cached.stats().calls, callsBefore + 1);
  console.log("6. after invalidate, calls:", cached.stats().calls);

  // different keys are independent
  cached.clear();
  const callsBeforeKeys = cached.stats().calls;
  await Promise.all([cached.get("x"), cached.get("y")]);
  assert.strictEqual(cached.stats().calls, callsBeforeKeys + 2);
  console.log("7. two keys, two calls:", cached.stats().calls - callsBeforeKeys);

  // the default real clock works too, with a short ttl
  const real = createCachedFetcher(fakeApi, { ttl: 30 });
  await real.get("r");
  await real.get("r");
  assert.strictEqual(real.stats().calls, 1);
  await new Promise((resolve) => setTimeout(resolve, 50));
  await real.get("r");
  assert.strictEqual(real.stats().calls, 2);
  console.log("8. real clock, ttl 30 ms, calls:", real.stats().calls);
}
main();
