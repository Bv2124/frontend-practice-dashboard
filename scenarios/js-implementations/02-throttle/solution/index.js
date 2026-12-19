/**
 * WHAT:  throttle(fn, wait, { leading, trailing }) with cancel().
 * WHY:   Tests closures, timers and the difference between throttle and debounce.
 * HOW:
 *   1. Remember when `fn` last ran (`lastRun`).
 *   2. A call inside the window is NOT run. Its args are saved.
 *   3. One timer runs the saved call when the window ends (trailing).
 *   4. A run (leading or trailing) resets `lastRun`.
 * EDGE CASES: leading off, trailing off, cancel, `this`, a call after a quiet period.
 * COMPLEXITY: O(1) per call, one timer at most.
 */
import assert from "node:assert";

function throttle(fn, wait, { leading = true, trailing = true } = {}) {
  // STEP 1: private state in the closure.
  let lastRun = null; // timestamp of the last run, null = never / reset
  let timerId = null;
  let pendingArgs = null;
  let pendingThis;

  function run(args, context) {
    lastRun = Date.now();
    fn.apply(context, args);
  }

  function onTimer() {
    timerId = null;
    if (pendingArgs) {
      const args = pendingArgs;
      const context = pendingThis;
      pendingArgs = null;
      pendingThis = undefined;
      run(args, context); // a trailing run starts a new window
    }
  }

  // COMMON MISTAKE: arrow function here loses the caller's `this`.
  function throttled(...args) {
    const now = Date.now();
    // STEP 2: with `leading: false` a call after a quiet period only opens a window.
    if (!leading && (lastRun === null || now - lastRun >= wait)) lastRun = now;
    const remaining = wait - (now - lastRun);

    if (lastRun === null || remaining <= 0) {
      // STEP 3: the window is over: run now.
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
      pendingArgs = null;
      run(args, this);
    } else if (trailing) {
      // STEP 4: inside the window: remember the LATEST args, one timer only.
      pendingArgs = args;
      pendingThis = this;
      if (timerId === null) timerId = setTimeout(onTimer, remaining);
    }
  }

  throttled.cancel = function () {
    clearTimeout(timerId);
    timerId = null;
    pendingArgs = null;
    pendingThis = undefined;
    lastRun = null;
  };

  return throttled;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: explain why you used ONE timer and kept the latest args.
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  let calls = [];
  const record = (...args) => calls.push(args[0]);

  const both = throttle(record, 40);
  both(1);
  both(2);
  both(3);
  console.log("1. leading runs at once:", JSON.stringify(calls));
  assert.deepStrictEqual(calls, [1]);
  await sleep(80);
  console.log("2. trailing runs with the latest args:", JSON.stringify(calls));
  assert.deepStrictEqual(calls, [1, 3]);

  calls = [];
  const leadingOnly = throttle(record, 40, { trailing: false });
  leadingOnly(1);
  leadingOnly(2);
  await sleep(80);
  console.log("3. trailing off:", JSON.stringify(calls));
  assert.deepStrictEqual(calls, [1]);

  calls = [];
  const trailingOnly = throttle(record, 40, { leading: false });
  trailingOnly(1);
  trailingOnly(2);
  assert.deepStrictEqual(calls, [], "leading is off");
  await sleep(80);
  console.log("4. leading off:", JSON.stringify(calls));
  assert.deepStrictEqual(calls, [2]);

  calls = [];
  const lateOpen = throttle(record, 40, { leading: false });
  lateOpen(1);
  await sleep(80);
  lateOpen(2); // after a quiet period, leading is still off
  assert.deepStrictEqual(calls, [1], "leading off also applies after a pause");
  await sleep(80);
  assert.deepStrictEqual(calls, [1, 2]);

  calls = [];
  const spaced = throttle(record, 40);
  spaced(1);
  await sleep(80);
  spaced(2);
  console.log("5. call after a quiet period runs at once:", JSON.stringify(calls));
  assert.deepStrictEqual(calls, [1, 2]);
  await sleep(60);
  assert.deepStrictEqual(calls, [1, 2], "no extra trailing run");

  calls = [];
  const cancelled = throttle(record, 40);
  cancelled(1);
  cancelled(2);
  cancelled.cancel();
  await sleep(80);
  console.log("6. cancel drops the trailing call:", JSON.stringify(calls));
  assert.deepStrictEqual(calls, [1]);

  // Rate check: 10 calls spread over ~50 ms with a 60 ms window must run far fewer than 10 times.
  calls = [];
  const steady = throttle(record, 60);
  for (let i = 0; i < 10; i++) {
    steady(i);
    await sleep(5);
  }
  await sleep(100);
  console.log("7. 10 calls over ~50 ms ran fewer times:", calls.length);
  assert.ok(calls.length >= 2 && calls.length < 10);
  assert.strictEqual(calls[calls.length - 1], 9, "last call must not be lost");

  let seenThis;
  const owner = {
    move: throttle(function () {
      seenThis = this;
    }, 40),
  };
  owner.move();
  console.log("8. this is kept:", seenThis === owner);
  assert.strictEqual(seenThis, owner);
}

main()
  .then(() => console.log("All throttle checks passed"))
  .catch((error) => {
    console.log("FAIL:", error.message);
    process.exitCode = 1;
  });
