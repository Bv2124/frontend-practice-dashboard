/**
 * WHAT:  Tests instanceof against classes, primitives, null prototypes and custom rules.
 * WHY:   Checks that you understand prototype chains and not just class syntax.
 * HOW:
 *   1. instanceof starts at the left object's prototype.
 *   2. It walks up the chain until it finds C.prototype (true) or null (false).
 *   3. Symbol.hasInstance can replace this algorithm.
 * EDGE CASES: primitives, Object.create(null), replaced prototypes.
 */

// STEP 1: inheritance. The chain is Dog.prototype -> Animal.prototype -> Object.prototype.
class Animal {}
class Dog extends Animal {}
const d = new Dog();
console.log("1.", d instanceof Dog, d instanceof Animal, d instanceof Object);

// STEP 2: arrays are objects too.
console.log("2.", [] instanceof Array, [] instanceof Object, typeof []);

// STEP 3: primitives are not instances, wrapper objects are.
// COMMON MISTAKE: expecting "text" instanceof String to be true.
console.log("3.", "text" instanceof String, new String("text") instanceof String);

// STEP 4: functions and Object. Function.prototype's chain leads to Object.prototype.
console.log("4.", (() => {}) instanceof Function, Function instanceof Object, Object instanceof Function);

// STEP 5: no prototype means no chain to search.
console.log("5.", Object.create(null) instanceof Object);

// STEP 6: the check is live. Replacing the prototype breaks old instances.
function Cat() {}
const cat = new Cat();
Cat.prototype = {};
// INTERVIEW TIP: this shows that instanceof compares against the CURRENT prototype.
console.log("6.", cat instanceof Cat);

// STEP 7: Symbol.hasInstance lets a class decide by itself.
class Even {
  static [Symbol.hasInstance](n) {
    return n % 2 === 0;
  }
}
console.log("7.", 4 instanceof Even, 3 instanceof Even);

// STEP 8: null is not an object, and the right side must be callable.
console.log("8.", null instanceof Object);
try {
  ({}) instanceof 5;
} catch (error) {
  console.log("9.", error.constructor.name);
}
