/**
 * WHAT:  Demonstrates currying, a generic curry helper and when each stage runs.
 * WHY:   Tests closures, higher-order functions and `fn.length`.
 * HOW:
 *   1. Each call returns a function that closes over the earlier arguments.
 *   2. A generic curry collects arguments until it has `fn.length` of them.
 *   3. Logs show that the stages run at different moments.
 * EDGE CASES: default/rest parameters change fn.length.
 */

// STEP 1: manual currying with arrow functions. Each arrow remembers a, b.
const add = (a) => (b) => (c) => a + b + c;
console.log("1.", add(1)(2)(3));

// STEP 2: a partly applied function is just a function waiting for more.
const add1 = add(1);
console.log("2.", typeof add1, add1.length);
console.log("3.", add1(2)(3));

// STEP 3: a generic curry helper.
function curry(fn) {
  return function curried(...args) {
    // Enough arguments? Call the real function.
    if (args.length >= fn.length) return fn(...args);
    // Otherwise return a function that gathers more arguments.
    return (...more) => curried(...args, ...more);
  };
}
const sum3 = (a, b, c) => a + b + c;
const curriedSum = curry(sum3);
// INTERVIEW TIP: this version accepts any grouping of the arguments.
console.log("4.", curriedSum(1, 2, 3), curriedSum(1)(2, 3), curriedSum(1, 2)(3), curriedSum(1)(2)(3));

// STEP 4: fn.length only counts parameters BEFORE the first default or rest.
// COMMON MISTAKE: curry() on such a function would call it too early or too late.
console.log("5.", ((a, b = 2, c) => {}).length, ((...rest) => {}).length);

// STEP 5: when does each stage run? Follow the numbers.
const logged = (a) => {
  // Runs during the FIRST call.
  console.log("6. outer runs, a =", a);
  return (b) => {
    // Runs during the SECOND call.
    console.log("8. inner runs, b =", b);
    return a + b;
  };
};
const waiting = logged(1);
// Nothing from the inner function has run yet.
console.log("7. between the two calls");
console.log("9. result:", waiting(2));
