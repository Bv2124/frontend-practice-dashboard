/**
 * WHAT:  pipe(...fns) runs functions left to right, compose(...fns) right to left.
 * WHY:   Checks functional thinking, reduce, and edge cases (empty list, validation).
 * HOW:
 *   1. Validate that every argument is a function.
 *   2. Return a function. The first function to run gets all arguments.
 *   3. The result of each function is the input of the next one (reduce).
 *   4. compose = pipe with the functions in reverse order.
 * EDGE CASES: no functions (identity), multi-argument first function, non function input.
 * COMPLEXITY: O(n) calls for n functions.
 */
import assert from "node:assert";

function assertFunctions(fns) {
  for (const fn of fns) {
    if (typeof fn !== "function") {
      throw new TypeError(`Expected a function but got ${typeof fn}`);
    }
  }
}

function pipe(...fns) {
  // STEP 1: fail early, when composing, not later when calling.
  assertFunctions(fns);
  // Copy so later changes to the caller's array cannot affect us.
  const steps = [...fns];

  return function (...args) {
    // STEP 2: identity for an empty list.
    if (steps.length === 0) return args[0];
    // STEP 3: the first function takes all the args, the rest take one value.
    const [first, ...rest] = steps;
    return rest.reduce((value, fn) => fn(value), first.apply(this, args));
  };
}

function compose(...fns) {
  assertFunctions(fns);
  // STEP 4: compose is pipe in reverse.
  // COMMON MISTAKE: fns.reverse() would mutate the caller's array.
  return pipe(...[...fns].reverse());
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: mention the async version: fns.reduce((p, fn) => p.then(fn), Promise.resolve(x)).
function main() {
  const add1 = (x) => x + 1;
  const double = (x) => x * 2;
  const square = (x) => x * x;

  console.log("1. pipe:", pipe(add1, double, square)(2));
  assert.strictEqual(pipe(add1, double, square)(2), 36);

  console.log("2. compose:", compose(add1, double, square)(2));
  assert.strictEqual(compose(add1, double, square)(2), 9);

  console.log("3. first fn with 2 args:", pipe((a, b) => a + b, double)(2, 3));
  assert.strictEqual(pipe((a, b) => a + b, double)(2, 3), 10);
  assert.strictEqual(compose(double, (a, b) => a + b)(2, 3), 10);

  console.log("4. empty pipe and compose:", pipe()(5), compose()(7));
  assert.strictEqual(pipe()(5), 5);
  assert.strictEqual(compose()(7), 7);

  assert.throws(() => pipe(add1, "x"), TypeError);
  assert.throws(() => compose(null), TypeError);
  console.log("5. non function throws TypeError: true");

  // The same pipe can be called many times and the input list is not changed.
  const list = [add1, double];
  const composed = compose(...list);
  assert.strictEqual(composed(1), 3); // add1(double(1))
  assert.strictEqual(composed(1), 3);
  assert.deepStrictEqual(list, [add1, double]);
  console.log("6. reusable and no mutation:", composed(1), composed(5));

  // Real life: clean up a string.
  const slugify = pipe(
    (s) => s.trim(),
    (s) => s.toLowerCase(),
    (s) => s.replace(/\s+/g, "-")
  );
  console.log("7. slugify:", slugify("  Hello Big World "));
  assert.strictEqual(slugify("  Hello Big World "), "hello-big-world");
}

main();
console.log("All pipe/compose checks passed");
