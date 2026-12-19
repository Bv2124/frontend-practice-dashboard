/**
 * WHAT:  retryRequest(fn, options): retries a failing async call with exponential
 *        backoff, optional jitter, error classification and cancellation.
 * WHY:   Flaky networks are normal. Interviewers check that you retry only transient
 *        errors, cap the delays, avoid synchronised retries (jitter), and rethrow cleanly.
 * HOW:
 *   1. Loop attempt = 0..retries and await fn(attempt) inside try/catch.
 *   2. Rethrow when out of attempts or when the error is not retryable.
 *   3. Compute delay = min(maxDelay, baseDelay * factor ** attempt), then apply jitter.
 *   4. Report with onRetry, then wait (abortable). Loop again.
 * EDGE CASES: 4xx errors, retries = 0, abort while waiting, last error wins.
 * COMPLEXITY: at most retries + 1 calls to fn.
 */
const assert = require("node:assert");

// Fake flaky API: fails `failures` times with HTTP status `status`, then succeeds.
function createFlakyApi({ failures = 2, status = 503 } = {}) {
  let calls = 0;
  return {
    get calls() {
      return calls;
    },
    async get() {
      calls++;
      if (calls <= failures) {
        const err = new Error("HTTP " + status);
        err.status = status;
        throw err;
      }
      return { ok: true, calls };
    },
  };
}

// A sleep that can be cancelled. Analogy: an alarm clock you can switch off.
function realSleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason);
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal.reason);
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

// STEP 1: decide which errors are worth another try.
// INTERVIEW TIP: say "transient errors only: network, 429, 5xx".
function defaultShouldRetry(error) {
  if (typeof error.status !== "number") return true; // no status = network level failure
  return error.status === 429 || error.status >= 500;
}

async function retryRequest(fn, options = {}) {
  const { retries = 3, baseDelay = 100, factor = 2, maxDelay = 2000, jitter = false } = options;
  const { shouldRetry = defaultShouldRetry, onRetry, sleep = realSleep, random = Math.random, signal } = options;

  // STEP 2: one loop is easier to read than recursion.
  for (let attempt = 0; ; attempt++) {
    // Do not even start a new attempt when the caller already gave up.
    signal?.throwIfAborted();
    try {
      // COMMON MISTAKE: `return fn(attempt)` without await. The rejection would skip our catch.
      return await fn(attempt);
    } catch (error) {
      // STEP 3: out of attempts, or an error that will never succeed (400, 404...): rethrow.
      if (attempt >= retries || !shouldRetry(error)) throw error;

      // STEP 4: exponential backoff with a cap: 100, 200, 400, ... up to maxDelay.
      const exponential = Math.min(maxDelay, baseDelay * factor ** attempt);
      // Full jitter: a random wait between 0 and the exponential value.
      // Analogy: guests arrive spread out instead of all ringing the bell at 8:00 sharp.
      const delay = jitter ? Math.round(random() * exponential) : exponential;

      onRetry?.({ attempt, delay, error });
      await sleep(delay, signal); // rejects with AbortError if the signal fires
    }
  }
}

// STEP 5: demo and checks. The script throws when something is wrong.
async function main() {
  const delays = [];
  const sleep = async (ms) => {
    delays.push(ms);
  };

  // Fails twice with 503, then succeeds. Waits: 100, 200.
  let api = createFlakyApi({ failures: 2, status: 503 });
  const logs = [];
  const result = await retryRequest(() => api.get(), { sleep, onRetry: (info) => logs.push(info) });
  assert.deepStrictEqual(result, { ok: true, calls: 3 });
  assert.strictEqual(api.calls, 3);
  assert.deepStrictEqual(delays, [100, 200]);
  assert.deepStrictEqual(logs.map((l) => l.attempt), [0, 1]);
  assert.strictEqual(logs[0].error.status, 503);
  console.log("1. flaky 503 then ok: calls", api.calls, "waits", delays.join(","));

  // 400 is a client error: no retry at all.
  delays.length = 0;
  api = createFlakyApi({ failures: 5, status: 400 });
  await assert.rejects(retryRequest(() => api.get(), { sleep }), { status: 400 });
  assert.strictEqual(api.calls, 1);
  assert.deepStrictEqual(delays, []);
  console.log("2. 400 is not retried: calls", api.calls);

  // 429 and network errors (no status) are retried.
  api = createFlakyApi({ failures: 1, status: 429 });
  await retryRequest(() => api.get(), { sleep });
  assert.strictEqual(api.calls, 2);
  let n = 0;
  await retryRequest(async () => (++n < 2 ? Promise.reject(new TypeError("fetch failed")) : "net ok"), { sleep });
  assert.strictEqual(n, 2);
  console.log("3. 429 and network errors are retried");

  // Always failing: last error, retries + 1 calls, 3 waits.
  delays.length = 0;
  api = createFlakyApi({ failures: 99, status: 503 });
  await assert.rejects(retryRequest(() => api.get(), { sleep }), { message: "HTTP 503" });
  assert.strictEqual(api.calls, 4);
  assert.deepStrictEqual(delays, [100, 200, 400]);
  console.log("4. gave up after", api.calls, "calls, waits", delays.join(","));

  // The cap keeps delays bounded.
  delays.length = 0;
  api = createFlakyApi({ failures: 99, status: 500 });
  await assert.rejects(retryRequest(() => api.get(), { retries: 5, baseDelay: 100, maxDelay: 300, sleep }));
  assert.deepStrictEqual(delays, [100, 200, 300, 300, 300]);
  console.log("5. capped waits:", delays.join(","));

  // Jitter: random() = 0.5 halves each delay (deterministic because random is injected).
  delays.length = 0;
  api = createFlakyApi({ failures: 99, status: 503 });
  await assert.rejects(retryRequest(() => api.get(), { jitter: true, random: () => 0.5, sleep }));
  assert.deepStrictEqual(delays, [50, 100, 200]);
  console.log("6. jittered waits:", delays.join(","));

  // retries 0 means one call and no waiting.
  delays.length = 0;
  api = createFlakyApi({ failures: 99, status: 503 });
  await assert.rejects(retryRequest(() => api.get(), { retries: 0, sleep }));
  assert.strictEqual(api.calls, 1);
  console.log("7. retries 0: calls", api.calls);

  // Abort during the wait: no more attempts, AbortError.
  api = createFlakyApi({ failures: 99, status: 503 });
  const controller = new AbortController();
  setTimeout(() => controller.abort(), 10);
  const started = Date.now();
  await assert.rejects(
    retryRequest(() => api.get(), { baseDelay: 100, signal: controller.signal }),
    { name: "AbortError" }
  );
  assert.strictEqual(api.calls, 1);
  assert.ok(Date.now() - started < 95, "the wait must stop as soon as we abort");
  console.log("8. aborted during the wait: calls", api.calls);

  // The real timer path works too, with tiny delays.
  api = createFlakyApi({ failures: 2, status: 503 });
  const real = await retryRequest(() => api.get(), { baseDelay: 5 });
  assert.strictEqual(real.calls, 3);
  console.log("9. real timers work:", JSON.stringify(real));
}

main().catch((err) => {
  console.error("FAILED:", err.message);
  process.exitCode = 1;
});
