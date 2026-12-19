/**
 * WHAT:  sleep(ms) returns a promise that resolves after ms milliseconds.
 *        timeout(promise, ms) rejects if the promise is too slow.
 * WHY:   Tests if you can turn a callback API (setTimeout) into a promise.
 *        It is the base of debounce, retry and polling helpers.
 * HOW:
 *   1. sleep: new Promise + setTimeout(resolve, ms).
 *   2. timeout: Promise.race between the real promise and a timer that rejects.
 *   3. Clear the timer in finally so it cannot keep the process alive.
 * EDGE CASES: sleep(0) is still async, timer cleanup, rejection passes through.
 * COMPLEXITY: O(1).
 */
const assert = require("node:assert");

// STEP 1: promisify setTimeout.
// Analogy: a kitchen timer that gives you a ticket. The ticket is valid when it rings.
function sleep(ms) {
  // COMMON MISTAKE: setTimeout(resolve(), ms) calls resolve right away.
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// STEP 2: a deadline for any promise.
function timeout(promise, ms) {
  let timer;
  const deadline = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error("timeout")), ms);
  });
  // STEP 3: whoever settles first wins; always clean the timer.
  // INTERVIEW TIP: say "finally clears the timer so nothing keeps the process alive".
  return Promise.race([promise, deadline]).finally(() => clearTimeout(timer));
}

// ---- demo and checks ----
async function main() {
  const start = Date.now();
  await sleep(50);
  const elapsed = Date.now() - start;
  assert.ok(elapsed >= 45, "slept too short: " + elapsed);
  console.log("1. slept at least 45 ms: true");

  assert.strictEqual(await sleep(5), undefined);
  console.log("2. resolves with:", undefined);

  // sleep(0) must be asynchronous: the log below happens first
  const order = [];
  const p = sleep(0).then(() => order.push("after sleep"));
  order.push("sync");
  await p;
  assert.deepStrictEqual(order, ["sync", "after sleep"]);
  console.log("3. sleep(0) is async:", order.join(" > "));

  assert.strictEqual(await timeout(sleep(10).then(() => "fast"), 100), "fast");
  console.log("4. fast promise: fast");

  await assert.rejects(timeout(sleep(100), 10), { message: "timeout" });
  console.log("5. slow promise rejected: timeout");

  // the original rejection passes through untouched
  await assert.rejects(timeout(Promise.reject(new Error("original")), 50), { message: "original" });
  console.log("6. original error kept: original");
}
main();
