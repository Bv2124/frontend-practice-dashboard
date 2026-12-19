/**
 * WHAT:  The practical differences between a class and a constructor function.
 * WHY:   Shows whether you know classes are syntax sugar, and where they are stricter.
 * HOW:
 *   1. Define the same thing twice: with a function and with a class.
 *   2. Test calling without new, hoisting, enumeration and extracted methods.
 * EDGE CASES: leaking onto the global object, private fields.
 */

// STEP 1: the constructor function version.
function PersonFn(name) {
  this.name = name;
}
PersonFn.prototype.hello = function () {
  return "hi " + this.name;
};

// STEP 2: the class version.
class PersonClass {
  #secret = "hidden";
  constructor(name) {
    this.name = name;
  }
  hello() {
    return "hi " + this.name;
  }
  reveal() {
    return this.#secret;
  }
}

// STEP 3: both are functions and work the same with new.
console.log("1. typeof:", typeof PersonFn, typeof PersonClass);
console.log("2. same result:", new PersonFn("Ada").hello(), "|", new PersonClass("Ada").hello());

// STEP 4: calling WITHOUT new.
// COMMON MISTAKE: a function call without new quietly sets this.name on the global object.
const result = PersonFn("Leak");
console.log("3. function without new:", result, "| leaked:", globalThis.name);
delete globalThis.name;
try {
  PersonClass("Ada");
} catch (e) {
  console.log("4.", e.name + ":", e.message);
}

// STEP 5: hoisting. A function declaration is hoisted, a class is in the TDZ.
console.log("5. hoisted function:", typeof LaterFn);
try {
  new LaterClass();
} catch (e) {
  console.log("6.", e.name + ":", e.message);
}
function LaterFn() {}
class LaterClass {}

// STEP 6: class methods are not enumerable. Assigned prototype methods are.
// Analogy: a locked cookbook hides its internals from for...in.
const fnKeys = [];
for (const key in new PersonFn("x")) fnKeys.push(key);
const classKeys = [];
for (const key in new PersonClass("x")) classKeys.push(key);
console.log("7. for...in:", fnKeys.join(","), "|", classKeys.join(","));

// STEP 7: class bodies are strict. An extracted method has this === undefined.
// INTERVIEW TIP: the function version would use the global object instead.
const extracted = new PersonClass("Ada").hello;
try {
  extracted();
} catch (e) {
  console.log("8.", e.name + ":", e.message);
}

// STEP 8: private fields are enforced by the engine.
const person = new PersonClass("Ada");
console.log("9. private:", person.secret, person.reveal());
