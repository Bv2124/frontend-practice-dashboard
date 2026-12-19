/**
 * WHAT:  Shows how an IIFE gives each closure its own private variable.
 * WHY:   Tests closures, scope and hoisting, and knowledge of the pre-`let` fix.
 * HOW:
 *   1. A function expression wrapped in () and called with () runs at once.
 *   2. It creates a new scope each time it runs.
 *   3. Inner functions close over that scope, not the shared loop variable.
 * EDGE CASES: var hoisting inside the IIFE, private state, typeof on an undeclared name.
 */

// STEP 1: the broken version. Every function closes over the SAME `i`.
var funcs = [];
for (var i = 0; i < 3; i++) {
  funcs.push(function () {
    return i;
  });
}
// The loop has finished, so i is 3 for everyone.
// COMMON MISTAKE: expecting [0, 1, 2].
console.log("1.", funcs.map((f) => f()));

// STEP 2: the fixed version. The IIFE receives k and stores a copy in n.
// Analogy: each round gets its own locker holding a number.
var fixed = [];
for (var k = 0; k < 3; k++) {
  fixed.push(
    (function (n) {
      return function () {
        return n;
      };
    })(k)
  );
}
console.log("2.", fixed.map((f) => f()));

// STEP 3: private state (the module pattern).
// `count` lives inside the IIFE, only inc and get can touch it.
const counter = (function () {
  let count = 0;
  return {
    inc: () => ++count,
    get: () => count,
  };
})();
counter.inc();
counter.inc();
// INTERVIEW TIP: say "closures give me private state without classes".
// `count` is not visible outside, but typeof on an unknown name is safe.
console.log("3.", counter.get(), typeof count);

// STEP 4: hoisting inside an IIFE.
var x = "outer";
(function () {
  // The inner `var x` is hoisted to the top of this function (value undefined),
  // so it shadows the outer x even before the assignment line.
  console.log("4.", x);
  var x = "inner";
})();

// STEP 5: an arrow function can be an IIFE too, and its return value is usable.
const result = (() => 6 * 7)();
console.log("5.", result);
