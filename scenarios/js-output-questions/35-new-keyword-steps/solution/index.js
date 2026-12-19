/**
 * WHAT:  Walks through what the `new` operator does, step by step.
 * WHY:   Interviewers ask you to explain `new` or to implement it yourself.
 * HOW:
 *   1. Create an object whose prototype is Constructor.prototype.
 *   2. Run the constructor with `this` bound to that object.
 *   3. Return the object, unless the constructor returned another object.
 * EDGE CASES: returned objects vs primitives, calling without new.
 */

// STEP 1: a constructor function. Capital letter by convention.
function Person(name) {
  // By the time this line runs, `this` is already a Person-shaped object.
  console.log("A. this is a Person:", this instanceof Person);
  this.name = name;
}
// Shared method on the prototype (one copy for all instances).
Person.prototype.hello = function () {
  return "hi " + this.name;
};

// STEP 2: call it with new. Prints line A while the constructor runs.
const p = new Person("Ada");
console.log("1.", p.hello(), Object.getPrototypeOf(p) === Person.prototype);

// STEP 3: returning an OBJECT replaces the new object.
function ReturnsObject() {
  this.a = 1;
  return { b: 2 };
}
console.log("2.", new ReturnsObject());

// STEP 4: returning a PRIMITIVE is ignored.
// COMMON MISTAKE: expecting 42.
function ReturnsPrimitive() {
  this.a = 1;
  return 42;
}
console.log("3.", new ReturnsPrimitive());

// STEP 5: forgetting `new` in strict mode. `this` is undefined, so it throws.
function Strict() {
  "use strict";
  this.x = 1;
}
try {
  Strict();
} catch (error) {
  console.log("4.", error.constructor.name);
}

// STEP 6: our own version of `new`, following the 4 steps.
function myNew(Ctor, ...args) {
  // (1) + (2) create the object and link its prototype.
  const obj = Object.create(Ctor.prototype);
  // (3) run the constructor with this = obj.
  const result = Ctor.apply(obj, args);
  // (4) an object result wins, anything else is ignored.
  const isObject = result !== null && (typeof result === "object" || typeof result === "function");
  return isObject ? result : obj;
}
// INTERVIEW TIP: writing myNew on a whiteboard shows you really know `new`.
const q = myNew(Person, "Bob");
console.log("5.", q, Object.getPrototypeOf(q) === Person.prototype, q.hello());
