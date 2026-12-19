/**
 * WHAT:  once(fn) returns a function that runs fn a single time and then
 *        keeps returning that first result.
 * WHY:   A small closure and `this` question. Interviewers also love the
 *        follow up about falsy results and errors.
 * HOW:
 *   1. Keep `called` and `result` in the closure (the wrapper's backpack).
 *   2. First call: set the flag, run fn with this and args, save the result.
 *   3. Later calls: return the saved result.
 * EDGE CASES: result is undefined/0/false, this binding, extra arguments ignored,
 *   fn throws (we keep the flag set, so the error is not retried).
 * COMPLEXITY: O(1) extra work per call.
 */
const assert = require("node:assert");

function once(fn) {
  // STEP 1: private state. Analogy: a note in the function's backpack.
  let called = false;
  let result;

  // STEP 2: a regular function (not an arrow) so `this` is the caller's.
  return function (...args) {
    if (!called) {
      // COMMON MISTAKE: checking `result` instead of a flag. A function that
      // returns undefined or 0 would run again.
      called = true; // set BEFORE the call so a recursive call cannot re-enter
      // STEP 3: forward this and every argument.
      result = fn.apply(this, args);
      fn = null; // INTERVIEW TIP: drop the reference so fn can be garbage collected
    }
    return result;
  };
}

// ---- demo and checks ----
let count = 0;
const init = once(() => {
  count++;
  return 42;
});
assert.strictEqual(init(), 42);
assert.strictEqual(init(), 42);
assert.strictEqual(count, 1);
console.log("1. first and second call:", 42, 42, "fn ran", count, "time");

const add = once((a, b) => a + b);
assert.strictEqual(add(2, 3), 5);
assert.strictEqual(add(10, 20), 5); // later arguments are ignored
console.log("2. later args ignored:", add(10, 20));

let undefRuns = 0;
const nothing = once(() => {
  undefRuns++;
});
nothing();
nothing();
assert.strictEqual(undefRuns, 1);
console.log("3. undefined result still runs once:", undefRuns);

let zeroRuns = 0;
const zero = once(() => {
  zeroRuns++;
  return 0;
});
zero();
zero();
assert.strictEqual(zeroRuns, 1);
console.log("4. falsy result still runs once:", zeroRuns);

const obj = { name: "ada", getName: once(function () { return this.name; }) };
assert.strictEqual(obj.getName(), "ada");
console.log("5. this is forwarded:", obj.getName());
