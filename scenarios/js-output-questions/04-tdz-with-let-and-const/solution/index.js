/**
 * WHAT:  Demonstrates the temporal dead zone of let and const.
 * WHY:   Checks whether you really understand hoisting, not just "let is not hoisted".
 * HOW:
 *   1. Access a let variable before its declaration inside try / catch.
 *   2. Shadow an outer variable with an inner let in a block.
 *   3. Show typeof and default parameters in the TDZ.
 * EDGE CASES: typeof of an undeclared name is safe, typeof in the TDZ is not.
 */

// STEP 1: simple access before declaration.
try {
  console.log(early);
} catch (e) {
  console.log("1.", e.name + ":", e.message);
}
let early = "now initialised";
console.log("2. after declaration:", early);

// STEP 2: the inner let is hoisted to the top of its block and hides the outer one.
// Analogy: a reserved table that nobody can sit at yet.
const level = "outer";
{
  try {
    console.log("3. inside block:", level);
  } catch (e) {
    // COMMON MISTAKE: expecting "outer" here. The inner const shadows it for the whole block.
    console.log("3.", e.name + ":", e.message);
  }
  const level = "inner";
  console.log("4. after inner declaration:", level);
}

// STEP 3: typeof is safe for a name that does not exist, but not for a TDZ name.
console.log("5. typeof missing:", typeof neverDeclared);
try {
  console.log(typeof late);
} catch (e) {
  console.log("6.", e.name + ":", e.message);
}
let late = 1;

// STEP 4: default parameters are evaluated left to right and have a TDZ as well.
function pair(a = b, b = 2) {
  return [a, b];
}
try {
  pair();
} catch (e) {
  console.log("7.", e.name + ":", e.message);
}
// INTERVIEW TIP: pair(1) works because a already has a value and b is initialised in order.
console.log("8. pair(1):", pair(1).join(","));
