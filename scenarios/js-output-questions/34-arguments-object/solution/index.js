/**
 * WHAT:  Explores the arguments object: length, aliasing and arrow functions.
 * WHY:   Tests knowledge of legacy function internals and strict mode.
 * HOW:
 *   1. arguments holds every value passed in, as an array-like object.
 *   2. In sloppy mode it is linked to simple named parameters.
 *   3. Arrow functions do not have their own arguments.
 * EDGE CASES: default parameters, strict mode, conversion to an array.
 */

// STEP 1: arguments.length counts passed values, not declared parameters.
function show(a, b) {
  console.log(arguments.length, a, b);
}
// One value passed: length 1, `b` is undefined.
process.stdout.write("1. ");
show(1);
// Three values passed: the extra one exists only in `arguments`.
process.stdout.write("2. ");
show(1, 2, 3);

// STEP 2: sloppy mode links arguments[0] and the parameter `a`.
function sloppy(a) {
  arguments[0] = 99;
  return a;
}
// COMMON MISTAKE: expecting 1. In sloppy mode `a` follows arguments[0].
console.log("3.", sloppy(1));

// STEP 3: strict mode removes the link.
function strict(a) {
  "use strict";
  arguments[0] = 99;
  return a;
}
console.log("4.", strict(1));

// STEP 4: a default parameter also removes the link.
function withDefault(a = 0) {
  arguments[0] = 99;
  return a;
}
console.log("5.", withDefault(1));

// STEP 5: arguments is array-like, not an array.
function inspect() {
  return [Array.isArray(arguments), typeof arguments];
}
console.log("6.", inspect());
function collect() {
  return arguments;
}
// Its type tag says "Arguments", not "Array".
console.log("7.", Object.prototype.toString.call(collect(1, 2)));
function sum() {
  // Convert first, then use array methods.
  return Array.from(arguments).reduce((total, n) => total + n, 0);
}
console.log("8.", sum(1, 2, 3));

// STEP 6: arrow functions have no own `arguments`. They see the outer one.
function outer() {
  const inner = () => arguments[0];
  return inner("inner arg");
}
// INTERVIEW TIP: "arrow functions capture arguments lexically, like this".
console.log("9.", outer("outer arg"));

// STEP 7: rest parameters are the modern, real-array alternative.
function rest(...args) {
  return [Array.isArray(args), args.length];
}
console.log("10.", rest(1, 2));
