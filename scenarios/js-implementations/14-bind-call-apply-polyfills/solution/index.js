/**
 * WHAT:  myCall, myApply and myBind on Function.prototype (polyfills for call, apply, bind).
 * WHY:   Tests your understanding of `this`, closures, rest/spread and `new`.
 * HOW:
 *   1. `this` comes from the object before the dot, so put the function ON the context object.
 *   2. Use a unique Symbol key and delete it afterwards.
 *   3. myApply is myCall with an array.
 *   4. myBind returns a closure that joins bound + later arguments, and handles `new`.
 * EDGE CASES: null / undefined / primitive context, no leftover keys, `new` on a bound function.
 * COMPLEXITY: O(n) for n arguments.
 */
import assert from "node:assert";

// Shared helper: run `fn` as a method of `context` so the engine sets `this`.
function invokeWithThis(fn, context, args) {
  // STEP 1: null / undefined -> globalThis. Primitives are boxed (5 -> Number object).
  const target = context === null || context === undefined ? globalThis : Object(context);
  // STEP 2: a Symbol key can never clash with a real property.
  const key = Symbol("fn");
  target[key] = fn;
  try {
    // STEP 3: called as target[key](...), so `this === target`.
    return target[key](...args);
  } finally {
    // COMMON MISTAKE: leaving the temporary property on the object (or not cleaning up on throw).
    delete target[key];
  }
}

function assertCallable(fn, name) {
  if (typeof fn !== "function") throw new TypeError(`${name} must be called on a function`);
}

Function.prototype.myCall = function (context, ...args) {
  assertCallable(this, "myCall");
  return invokeWithThis(this, context, args);
};

Function.prototype.myApply = function (context, argsArray) {
  assertCallable(this, "myApply");
  if (argsArray === null || argsArray === undefined) return invokeWithThis(this, context, []);
  if (typeof argsArray !== "object" && typeof argsArray !== "function") {
    throw new TypeError("CreateListFromArrayLike called on non-object");
  }
  // Array.from also accepts array likes such as { length: 2, 0: "a", 1: "b" }.
  return invokeWithThis(this, context, Array.from(argsArray));
};

Function.prototype.myBind = function (context, ...boundArgs) {
  assertCallable(this, "myBind");
  const original = this;

  // STEP 4: the bound function is a closure over `original`, `context` and `boundArgs`.
  function bound(...laterArgs) {
    const allArgs = [...boundArgs, ...laterArgs];
    // STEP 5: `new bound()` sets new.target. Then the bound `this` is ignored.
    // INTERVIEW TIP: Reflect.construct also works when `original` is a class.
    if (new.target) {
      return Reflect.construct(original, allArgs, new.target === bound ? original : new.target);
    }
    return invokeWithThis(original, context, allArgs);
  }
  return bound;
};

// ---------- checks (throw if the implementation is wrong) ----------
function main() {
  function greet(greeting, punctuation) {
    return `${greeting}, ${this.name}${punctuation}`;
  }
  const user = { name: "Ana" };

  console.log("1. myCall:", greet.myCall(user, "Hi", "!"));
  assert.strictEqual(greet.myCall(user, "Hi", "!"), greet.call(user, "Hi", "!"));

  console.log("2. myApply:", greet.myApply(user, ["Hello", "?"]));
  assert.strictEqual(greet.myApply(user, ["Hello", "?"]), "Hello, Ana?");

  const hey = greet.myBind(user, "Hey");
  console.log("3. myBind:", hey("..."));
  assert.strictEqual(hey("..."), "Hey, Ana...");
  assert.strictEqual(hey("!"), "Hey, Ana!", "bound function can be called many times");

  console.log("4. no leftover keys:", Object.getOwnPropertySymbols(user).length === 0);
  assert.deepStrictEqual(Object.getOwnPropertySymbols(user), []);
  assert.deepStrictEqual(Object.keys(user), ["name"]);

  // Throwing functions must not leave the key behind either.
  function boom() {
    throw new Error("boom");
  }
  assert.throws(() => boom.myCall(user), /boom/);
  assert.deepStrictEqual(Object.getOwnPropertySymbols(user), []);

  // Primitive and missing context.
  function describeThis() {
    return typeof this;
  }
  console.log("5. primitive context is boxed:", describeThis.myCall(5));
  assert.strictEqual(describeThis.myCall(5), "object");
  function sloppy() {
    return this === globalThis;
  }
  assert.strictEqual(sloppy.myCall(null), true);
  assert.strictEqual(sloppy.myCall(undefined), true);

  // apply details.
  assert.strictEqual(Math.max.myApply(null, [3, 9, 4]), 9);
  assert.strictEqual(greet.myApply({ name: "Raj" }, { 0: "Yo", 1: "!", length: 2 }), "Yo, Raj!");
  function count() {
    return arguments.length;
  }
  assert.strictEqual(count.myApply(null), 0);
  assert.throws(() => count.myApply(null, 5), TypeError);

  // bind: partial application keeps order, returns a new function.
  function add3(a, b, c) {
    return `${this.tag}:${a + b + c}`;
  }
  const add = add3.myBind({ tag: "sum" }, 1, 2);
  console.log("6. partial arguments:", add(3));
  assert.strictEqual(add(3), "sum:6");
  assert.notStrictEqual(add, add3);

  // Binding twice: the FIRST bound this wins (like native).
  const twice = greet.myBind({ name: "First" }, "Hi").myBind({ name: "Second" });
  console.log("7. bind twice:", twice("!"));
  assert.strictEqual(twice("!"), greet.bind({ name: "First" }, "Hi").bind({ name: "Second" })("!"));

  // new on a bound function ignores the bound this.
  function Point(x, y) {
    this.x = x;
    this.y = y;
  }
  Point.prototype.sum = function () {
    return this.x + this.y;
  };
  const BoundPoint = Point.myBind({ ignored: true }, 1);
  const point = new BoundPoint(2);
  console.log("8. new on a bound function:", point.x, point.y, point instanceof Point, point.sum());
  assert.strictEqual(point.x, 1);
  assert.strictEqual(point.y, 2);
  assert.ok(point instanceof Point);
  assert.strictEqual(point.sum(), 3);
  assert.strictEqual(point.ignored, undefined);

  // It also works with a class.
  class Box {
    constructor(w, h) {
      this.area = w * h;
    }
  }
  assert.strictEqual(new (Box.myBind(null, 3))(4).area, 12);

  // Non functions are rejected.
  assert.throws(() => Function.prototype.myCall.call({}, null), TypeError);
  assert.throws(() => Function.prototype.myBind.call(42), TypeError);
}

main();
console.log("All bind / call / apply checks passed");
