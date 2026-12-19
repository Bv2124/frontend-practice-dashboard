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

const realSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Default rule: retry network errors (no status), 429 and 5xx. Never retry other 4xx.
// TODO: implement it.
function defaultShouldRetry(error) {
  return false;
}

// TODO: implement retryRequest.
// 1. loop attempt = 0..retries, `return await fn(attempt)` inside try/catch
// 2. rethrow when out of attempts or when shouldRetry(error) is false
// 3. delay = Math.min(maxDelay, baseDelay * factor ** attempt); with jitter: random() * delay
// 4. call onRetry({ attempt, delay, error }) and then await sleep(delay, signal)
async function retryRequest(fn, options = {}) {
  const { retries = 3, baseDelay = 100, factor = 2, maxDelay = 2000, jitter = false } = options;
  const { shouldRetry = defaultShouldRetry, onRetry, sleep = realSleep, random = Math.random, signal } = options;
  return fn(0);
}

async function main() {
  const api = createFlakyApi({ failures: 2, status: 503 });
  const delays = [];
  try {
    const result = await retryRequest(() => api.get(), {
      sleep: async (ms) => delays.push(ms),
      onRetry: ({ attempt, delay }) => console.log("  retry", attempt + 1, "in", delay, "ms"),
    });
    console.log("1. result:", result, "calls:", api.calls, "waits:", delays.join(","), "(target: 100,200)");
  } catch (err) {
    console.log("1. rejected:", err.message, "(target: resolve after 3 calls)");
  }

  const bad = createFlakyApi({ failures: 5, status: 400 });
  try {
    await retryRequest(() => bad.get(), { sleep: async () => {} });
  } catch (err) {
    console.log("2. 400 error, calls:", bad.calls, "(target: 1)");
  }
}
main();
