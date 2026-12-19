/**
 * WHAT:  Compares call, apply and bind on the same function.
 * WHY:   Basic this-control question, also a gateway to the bind polyfill question.
 * HOW:
 *   1. call: run now, args one by one.
 *   2. apply: run now, args as an array.
 *   3. bind: return a new function with this (and args) fixed.
 * EDGE CASES: re-binding a bound function, name and length of a bound function.
 */

function greet(greeting, punctuation) {
  return greeting + ", " + this.name + punctuation;
}

const ada = { name: "Ada" };
const bob = { name: "Bob" };

// STEP 1: call = run now, arguments listed one by one.
console.log("1. call:", greet.call(ada, "Hi", "!"));

// STEP 2: apply = run now, arguments inside an array.
console.log("2. apply:", greet.apply(bob, ["Hello", "?"]));

// STEP 3: bind = make a new function, do NOT run it yet. "Hey" is pre-filled.
// Analogy: a copy of the tool glued to one owner.
const greetAda = greet.bind(ada, "Hey");
console.log("3. bound:", greetAda("."));

// STEP 4: a bound this cannot be replaced.
// COMMON MISTAKE: expecting "Hey, Bob!" here.
console.log("4. call on bound:", greetAda.call(bob, "!"));

// STEP 5: bound functions have their own name and a smaller length.
console.log("5. names:", greet.name, "|", greetAda.name);
console.log("6. lengths:", greet.length, "|", greetAda.length);

// STEP 6: apply with a null this is handy for spreading an array into arguments.
// INTERVIEW TIP: today we would write Math.max(...numbers).
const numbers = [4, 9, 2];
console.log("7. max:", Math.max.apply(null, numbers));

// STEP 7: a plain call has no owner. this is the global object (sloppy mode), which has no name.
const lost = greet;
console.log("8. plain call:", lost("Yo", "!"));
