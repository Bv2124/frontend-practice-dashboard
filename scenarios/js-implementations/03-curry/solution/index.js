/**
 * WHAT:  curry(fn) turns f(a, b, c) into f(a)(b)(c), f(a, b)(c), ...
 * WHY:   Tests closures, recursion, `fn.length` and immutability in a short question.
 * HOW:
 *   1. Read the arity: `fn.length`.
 *   2. If we already have enough args, call `fn`.
 *   3. Otherwise return a function that merges old + new args and tries again.
 * EDGE CASES: several args per call, extra args, reusing a partial result, zero arity, `this`.
 * COMPLEXITY: O(n) per call for copying args (n = arity), fine for small arities.
 */
import assert from "node:assert";

function curry(fn) {
  // STEP 1: the function that will be returned each time. It sees `args` (its backpack).
  function curried(...args) {
    // STEP 2: enough arguments? Then run the real function. Use >= for extra args.
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    // STEP 3: not enough yet. Wait for more and ask the same question again.
    // COMMON MISTAKE: pushing into a shared array. A new array keeps `add1` reusable.
    return function (...more) {
      return curried.apply(this, [...args, ...more]);
    };
  }
  return curried;
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: mention that `fn.length` ignores rest and default parameters.
function main() {
  const add = (a, b, c) => a + b + c;
  const c = curry(add);

  console.log("1. c(1)(2)(3):", c(1)(2)(3));
  assert.strictEqual(c(1)(2)(3), 6);
  console.log("2. c(1, 2)(3):", c(1, 2)(3));
  assert.strictEqual(c(1, 2)(3), 6);
  console.log("3. c(1)(2, 3):", c(1)(2, 3));
  assert.strictEqual(c(1)(2, 3), 6);
  console.log("4. c(1, 2, 3):", c(1, 2, 3));
  assert.strictEqual(c(1, 2, 3), 6);

  // Partial results must be independent.
  const add1 = c(1);
  const first = add1(2)(3);
  const second = add1(10)(20);
  console.log("5. reusable partial:", first, second);
  assert.strictEqual(first, 6);
  assert.strictEqual(second, 31);

  // Zero arity runs at once.
  console.log("6. zero arity:", curry(() => "hi")());
  assert.strictEqual(curry(() => "hi")(), "hi");

  // Extra arguments are passed through to the original function.
  const spy = curry(function (a, b) {
    return Array.from(arguments);
  });
  console.log("7. extra args pass through:", JSON.stringify(spy(1)(2, 3, 4)));
  assert.deepStrictEqual(spy(1)(2, 3, 4), [1, 2, 3, 4]);

  // Real life use: build specialised functions from one general one.
  const greet = curry((greeting, punctuation, name) => `${greeting}, ${name}${punctuation}`);
  const hello = greet("Hello")("!");
  console.log("8. specialised:", ["Ana", "Raj"].map(hello));
  assert.deepStrictEqual(["Ana", "Raj"].map(hello), ["Hello, Ana!", "Hello, Raj!"]);

  // `this` is kept when the method is called as obj.method(...).
  const counter = {
    base: 100,
    add: curry(function (a, b) {
      return this.base + a + b;
    }),
  };
  console.log("9. this is kept:", counter.add(1, 2));
  assert.strictEqual(counter.add(1, 2), 103);
}

main();
console.log("All curry checks passed");
