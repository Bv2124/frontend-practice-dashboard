/**
 * WHAT:  The classic "weird JavaScript" additions with arrays and objects.
 * WHY:   Tests if you know ToPrimitive and the string-or-number rule of +, not just memes.
 * HOW:
 *   1. Convert both operands to primitives ([] -> "", {} -> "[object Object]").
 *   2. If either is a string, concatenate. Otherwise add as numbers.
 *   3. Remember the statement-versus-expression parsing of a leading {.
 * EDGE CASES: minus operator, unary plus, eval of a statement.
 */

// A tiny helper so strings are shown with quotes and the type is visible.
const show = (v) => typeof v + ":" + (typeof v === "string" ? '"' + v + '"' : String(v));

// STEP 1: [] becomes "", so this is "" + "".
console.log("1. [] + []:", show([] + []));

// STEP 2: {} becomes "[object Object]", so this is a string concatenation.
console.log("2. [] + {}:", show([] + {}));

// STEP 3: inside console.log(...) this is an EXPRESSION, so {} is an object.
// COMMON MISTAKE: expecting 0 here.
console.log("3. {} + []:", show({} + []));

// STEP 4: as a STATEMENT, {} is an empty block and what remains is +[] which is 0.
// Analogy: the same words mean something else at the start of a sentence.
console.log("4. eval statement:", show(eval("{} + []")));

// STEP 5: other combinations. Arrays use join(","), so [1,2] becomes "1,2".
console.log("5. [1,2] + [3]:", show([1, 2] + [3]));
console.log("6. [] + 1:", show([] + 1));

// STEP 6: minus has no string meaning, so both sides become numbers.
// INTERVIEW TIP: say "plus may concatenate, minus always does math".
console.log("7. [] - 1:", show([] - 1));
console.log("8. +[] and +{}:", show(+[]), show(+{}));
