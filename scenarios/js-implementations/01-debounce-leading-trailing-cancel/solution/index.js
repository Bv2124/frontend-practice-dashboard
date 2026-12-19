/**
 * WHAT:  debounce(fn, wait, { leading, trailing }) with cancel() and flush().
 * WHY:   Interviewers ask it to test closures, timers, `this` handling and API design.
 * HOW:
 *   1. Keep `timerId`, the pending args and `this` in closure variables.
 *   2. Every call clears the old timer and starts a new one.
 *   3. When the timer fires, run `fn` (trailing) with the LAST args.
 *   4. If `leading` is on and no timer is running, run `fn` immediately.
 * EDGE CASES: one call with leading + trailing runs once, cancel, flush, `this`.
 * COMPLEXITY: O(1) time per call, O(1) extra memory.
 */
import assert from "node:assert";

function debounce(fn, wait, { leading = false, trailing = true } = {}) {
  // STEP 1: private state. Closure = a backpack the returned function carries around.
  let timerId = null;
  let pendingArgs = null; // args waiting for a trailing call (null = nothing pending)
  let pendingThis;

  function invoke() {
    const args = pendingArgs;
    const context = pendingThis;
    pendingArgs = null;
    pendingThis = undefined;
    fn.apply(context, args);
  }

  // COMMON MISTAKE: an arrow function here would lose the caller's `this`.
  function debounced(...args) {
    // STEP 2: is this the first call of a burst? (no timer running)
    const startsBurst = timerId === null;
    clearTimeout(timerId);

    if (startsBurst && leading) {
      // STEP 3: leading call runs now. Nothing is pending after it.
      fn.apply(this, args);
    } else if (trailing) {
      // STEP 4: remember the LAST args and `this` for the trailing call.
      pendingArgs = args;
      pendingThis = this;
    }

    // STEP 5: (re)start the quiet period. The timer fires when calls stop.
    timerId = setTimeout(() => {
      timerId = null;
      if (pendingArgs) invoke();
    }, wait);
  }

  debounced.cancel = function () {
    clearTimeout(timerId);
    timerId = null;
    pendingArgs = null;
    pendingThis = undefined;
  };

  debounced.flush = function () {
    clearTimeout(timerId);
    timerId = null;
    if (pendingArgs) invoke();
  };

  return debounced;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: say which cases you would test: burst, leading, both, cancel, this.
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  let calls = [];
  const record = (...args) => calls.push(args);

  const trailing = debounce(record, 30);
  trailing(1);
  trailing(2);
  trailing(3);
  assert.deepStrictEqual(calls, [], "must not run before wait");
  await sleep(60);
  console.log("1. trailing runs once with last args:", JSON.stringify(calls));
  assert.deepStrictEqual(calls, [[3]]);

  calls = [];
  const leadingOnly = debounce(record, 30, { leading: true, trailing: false });
  leadingOnly(1);
  leadingOnly(2);
  leadingOnly(3);
  console.log("2. leading only, right away:", JSON.stringify(calls));
  assert.deepStrictEqual(calls, [[1]]);
  await sleep(60);
  assert.deepStrictEqual(calls, [[1]], "trailing is off");

  calls = [];
  const both = debounce(record, 30, { leading: true });
  both(1);
  both(2);
  both(3);
  await sleep(60);
  console.log("3. leading + trailing:", JSON.stringify(calls));
  assert.deepStrictEqual(calls, [[1], [3]]);

  calls = [];
  const single = debounce(record, 30, { leading: true });
  single("only");
  await sleep(60);
  console.log("4. one call, leading + trailing runs once:", JSON.stringify(calls));
  assert.deepStrictEqual(calls, [["only"]]);

  calls = [];
  const cancelled = debounce(record, 30);
  cancelled(1);
  cancelled.cancel();
  await sleep(60);
  console.log("5. cancel drops the pending call:", JSON.stringify(calls));
  assert.deepStrictEqual(calls, []);

  calls = [];
  const flushed = debounce(record, 30);
  flushed("now");
  flushed.flush();
  console.log("6. flush runs it at once:", JSON.stringify(calls));
  assert.deepStrictEqual(calls, [["now"]]);
  await sleep(60);
  assert.deepStrictEqual(calls, [["now"]], "flush must not run twice");

  // Every call restarts the timer: second call at 40 ms delays the run.
  calls = [];
  const restart = debounce(record, 80);
  restart("a");
  await sleep(40);
  restart("b");
  await sleep(50); // ~90 ms after "a" (its timer would be over), but only ~50 ms after "b"
  assert.deepStrictEqual(calls, [], "timer must restart on each call");
  await sleep(100);
  console.log("7. timer restarts on every call:", JSON.stringify(calls));
  assert.deepStrictEqual(calls, [["b"]]);

  // `this` must be kept.
  let seenThis;
  const owner = {
    name: "owner",
    save: debounce(function () {
      seenThis = this;
    }, 20),
  };
  owner.save();
  await sleep(50);
  console.log("8. this is kept:", seenThis === owner);
  assert.strictEqual(seenThis, owner);
}

main()
  .then(() => console.log("All debounce checks passed"))
  .catch((error) => {
    console.log("FAIL:", error.message);
    process.exitCode = 1;
  });
