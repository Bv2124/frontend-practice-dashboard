/**
 * WHAT:  retry(fn, options) re-runs an async function with exponential backoff.
 * WHY:   Real apps call flaky networks. Interviewers check async/await loops,
 *        off by one care, and whether you know jitter and non transient errors.
 * HOW:
 *   1. Loop attempt = 0..retries and await fn(attempt) inside try/catch.
 *   2. On the last attempt rethrow the last error.
 *   3. Otherwise sleep min(baseDelay * 2 ** attempt, maxDelay) and loop again.
 *   4. sleep is injectable so the checks below run instantly.
 * EDGE CASES: retries = 0, success on first try, delay cap, last error wins.
 * COMPLEXITY: at most retries + 1 calls to fn.
 */
const assert = require("node:assert");

const realSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function retry(fn, { retries = 3, baseDelay = 100, maxDelay = 1000, sleep = realSleep } = {}) {
  // STEP 1: one loop is simpler and safer than recursion.
  for (let attempt = 0; ; attempt++) {
    try {
      // STEP 2: await INSIDE the try, otherwise rejections escape the catch.
      // COMMON MISTAKE: `return fn()` without await skips the catch block.
      return await fn(attempt);
    } catch (err) {
      // STEP 3: out of attempts, surface the LAST error.
      if (attempt >= retries) throw err;
      // STEP 4: wait 100, 200, 400... capped at maxDelay.
      // INTERVIEW TIP: in production add jitter, e.g. delay * (0.5 + Math.random() / 2).
      await sleep(Math.min(baseDelay * 2 ** attempt, maxDelay));
    }
  }
}

// ---- demo and checks ----
async function main() {
  const delays = [];
  const sleep = async (ms) => {
    delays.push(ms);
  };

  // success at once
  let calls = 0;
  const value = await retry(async () => (calls++, "fine"), { sleep });
  assert.strictEqual(value, "fine");
  assert.strictEqual(calls, 1);
  assert.deepStrictEqual(delays, []);
  console.log("1. success first try:", value, "calls", calls);

  // fails twice, then succeeds
  calls = 0;
  const flaky = async (attempt) => {
    calls++;
    if (attempt < 2) throw new Error("boom " + attempt);
    return "ok";
  };
  assert.strictEqual(await retry(flaky, { sleep }), "ok");
  assert.strictEqual(calls, 3);
  assert.deepStrictEqual(delays, [100, 200]);
  console.log("2. flaky result: ok, calls", calls, "delays", delays.join(","));

  // always fails: last error, 4 calls, 3 delays
  delays.length = 0;
  calls = 0;
  await assert.rejects(
    retry(async () => { calls++; throw new Error("fail " + calls); }, { sleep }),
    { message: "fail 4" }
  );
  assert.strictEqual(calls, 4);
  assert.deepStrictEqual(delays, [100, 200, 400]);
  console.log("3. always fails: last error fail 4, delays", delays.join(","));

  // retries 0: one call and no sleep
  delays.length = 0;
  calls = 0;
  await assert.rejects(retry(async () => { calls++; throw new Error("x"); }, { retries: 0, sleep }));
  assert.strictEqual(calls, 1);
  assert.deepStrictEqual(delays, []);
  console.log("4. retries 0: calls", calls);

  // delay cap
  await assert.rejects(
    retry(async () => { throw new Error("x"); }, { retries: 5, baseDelay: 100, maxDelay: 300, sleep })
  );
  assert.deepStrictEqual(delays, [100, 200, 300, 300, 300]);
  console.log("5. capped delays:", delays.join(","));

  // the default (real) sleep works too, with tiny delays
  calls = 0;
  const real = await retry(async () => (++calls < 2 ? Promise.reject(new Error("e")) : "real"), { baseDelay: 5 });
  assert.strictEqual(real, "real");
  console.log("6. real timer works:", real);
}
main();
