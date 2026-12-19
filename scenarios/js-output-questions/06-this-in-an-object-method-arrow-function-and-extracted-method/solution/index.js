/**
 * WHAT:  What "this" is for object methods, arrow functions and extracted methods.
 * WHY:   Interviewers love it because "this" is decided in four different ways.
 * HOW:
 *   1. A regular function gets this from the call site.
 *   2. An arrow function takes this from the code around it.
 *   3. Strict mode changes the default this from global to undefined.
 * EDGE CASES: callbacks inside methods, bind, strict functions.
 */

const user = {
  name: "Ada",

  // STEP 1: regular method. this = whatever is left of the dot at call time.
  regular() {
    return this.name;
  },

  // STEP 2: arrow function as a property. this comes from the module (module.exports = {}).
  // COMMON MISTAKE: using an arrow as an object method and expecting this === user.
  arrow: () => this.name,

  // STEP 3: an arrow inside a method borrows the method's this.
  viaArrow() {
    return [1].map(() => this.name)[0];
  },

  // STEP 4: a normal function used as a callback gets its own this (global in sloppy mode).
  viaFunction() {
    return [1].map(function () {
      return this.name;
    })[0];
  },
};

console.log("1. user.regular():", user.regular());
console.log("2. user.arrow():", user.arrow());
console.log("3. viaArrow:", user.viaArrow());
console.log("4. viaFunction:", user.viaFunction());

// STEP 5: extracting the method removes the object from the call.
// Analogy: a worker who was sent without the company badge.
const extracted = user.regular;
console.log("5. extracted():", extracted());

// STEP 6: bind makes this permanent.
// INTERVIEW TIP: bind returns a NEW function, the original is unchanged.
const bound = user.regular.bind(user);
console.log("6. bound():", bound());

// STEP 7: in strict mode a bare call has this === undefined, not the global object.
function strictThis() {
  "use strict";
  return this;
}
console.log("7. strict this:", strictThis());
console.log("8. sloppy this is global:", (function () { return this === globalThis; })());
