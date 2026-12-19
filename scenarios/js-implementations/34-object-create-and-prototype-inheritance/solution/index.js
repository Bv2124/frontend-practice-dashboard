/**
 * WHAT:  myCreate (a polyfill of Object.create) and inherit(Child, Parent),
 *        the classic recipe for constructor function inheritance.
 * WHY:   `class extends` is sugar over prototypes. Interviewers ask this to see
 *        if you understand the prototype chain, `constructor` and `instanceof`.
 * HOW:
 *   1. myCreate uses a throwaway constructor F whose prototype is `proto`.
 *   2. inherit sets Child.prototype = myCreate(Parent.prototype).
 *   3. Restore Child.prototype.constructor (non enumerable).
 *   4. Child constructors call Parent.call(this, ...); overrides call
 *      Parent.prototype.method.call(this) for "super".
 * EDGE CASES: null prototype, shared prototype bug, constructor property,
 *   live prototype lookup, own versus inherited properties.
 * COMPLEXITY: O(1) to wire up; property lookup is O(depth of the chain).
 */
const assert = require("node:assert");

// STEP 1: polyfill. Make an empty object that delegates to `proto`.
function myCreate(proto) {
  // Object.create(null) style: a prototype-less object cannot be made with `new F()`,
  // so use setPrototypeOf for that single case.
  if (proto === null) return Object.setPrototypeOf({}, null);
  function F() {} // throwaway constructor
  F.prototype = proto; // `new F()` links the new object to `proto`
  return new F();
}

// STEP 2: wire up inheritance.
// Analogy: Dog keeps its own notebook but falls back to Animal's book.
function inherit(Child, Parent) {
  // COMMON MISTAKE: Child.prototype = Parent.prototype. That shares ONE object,
  // so adding Dog methods would also change Animal.
  Child.prototype = myCreate(Parent.prototype);
  // STEP 3: replacing the prototype lost `constructor`. Put it back, hidden from for...in.
  Object.defineProperty(Child.prototype, "constructor", {
    value: Child,
    writable: true,
    configurable: true,
    enumerable: false,
  });
}

// ---- setup ----
function Animal(name) {
  this.name = name; // own property, lives on each instance
}
Animal.prototype.speak = function () {
  return this.name + " makes a sound"; // shared method, lives on the prototype
};

function Dog(name) {
  // STEP 4: call the parent constructor. COMMON MISTAKE: forgetting this, so
  // `name` is never set.
  Animal.call(this, name);
}
inherit(Dog, Animal);
Dog.prototype.speak = function () {
  // "super.speak()" in the old style. INTERVIEW TIP: class syntax hides this call.
  return Animal.prototype.speak.call(this) + ": woof";
};

// ---- demo and checks ----
const rex = new Dog("Rex");
assert.strictEqual(rex instanceof Dog, true);
assert.strictEqual(rex instanceof Animal, true);
console.log("1. instanceof Animal:", rex instanceof Animal);

assert.strictEqual(rex.speak(), "Rex makes a sound: woof");
assert.strictEqual(new Animal("Cat").speak(), "Cat makes a sound");
console.log("2. speak:", rex.speak());

assert.strictEqual(rex.constructor, Dog);
assert.deepStrictEqual(Object.keys(Dog.prototype), ["speak"]); // constructor is hidden
console.log("3. constructor is Dog:", rex.constructor === Dog);

const proto = { hello: () => "hi" };
const child = myCreate(proto);
assert.strictEqual(Object.getPrototypeOf(child), proto);
assert.strictEqual(child.hello(), "hi");
assert.deepStrictEqual(Object.keys(child), []);
console.log("4. myCreate prototype:", Object.getPrototypeOf(child) === proto);

// null prototype: a clean dictionary with no toString
const bare = myCreate(null);
assert.strictEqual(Object.getPrototypeOf(bare), null);
assert.strictEqual("toString" in bare, false);
console.log("5. null prototype has no toString:", !("toString" in bare));

// own versus inherited
assert.strictEqual(Object.hasOwn(rex, "name"), true);
assert.strictEqual(Object.hasOwn(rex, "speak"), false);
assert.strictEqual(Object.getPrototypeOf(Dog.prototype), Animal.prototype);
assert.notStrictEqual(Dog.prototype, Animal.prototype);
console.log("6. own vs inherited: name own, speak on the prototype");

// the chain is live: a method added later is visible to existing objects
Animal.prototype.eat = function () {
  return this.name + " eats";
};
assert.strictEqual(rex.eat(), "Rex eats");
assert.strictEqual(new Animal("Cat").eat(), "Cat eats");
assert.strictEqual(Object.hasOwn(Dog.prototype, "eat"), false);
console.log("7. live prototype lookup:", rex.eat());

// Dog methods do not leak into Animal
assert.strictEqual(new Animal("Cat").speak(), "Cat makes a sound");
console.log("8. Animal is unaffected by Dog overrides");
