/**
 * WHAT:  Shows what hoisting does to var, function declarations and function expressions.
 * WHY:   A classic question: it checks that you know how the engine prepares scope.
 * HOW:
 *   1. Before running, the engine creates all var / function bindings of the scope.
 *   2. var starts as undefined; function declarations start with their body.
 *   3. Then the code runs line by line.
 * EDGE CASES: same name used by a var and a function declaration.
 */

// STEP 1: var is hoisted and set to undefined, the value comes later.
// Analogy: the chair has a name tag, but nobody is sitting on it yet.
console.log("1. typeof a:", typeof a);
console.log("2. a:", a);
var a = 5;
console.log("3. a after assignment:", a);

// STEP 2: a function declaration is hoisted WITH its body.
console.log("4. hoisted():", hoisted());
function hoisted() {
  return "I am hoisted";
}

// STEP 3: a function expression only hoists the var, not the function.
console.log("5. typeof expr:", typeof expr);
try {
  expr();
} catch (e) {
  // COMMON MISTAKE: calling a function expression before the line that assigns it.
  console.log("6.", e.name + ":", e.message);
}
var expr = function () {
  return "never reached above";
};

// STEP 4: same name for a function and a var. The function is created first.
// INTERVIEW TIP: say "function declarations win the first pass, then assignments run in order".
console.log("7. typeof dup before:", typeof dup);
var dup = 1;
function dup() {}
console.log("8. typeof dup after:", typeof dup);
