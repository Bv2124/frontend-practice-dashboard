/**
 * WHAT:  Surprising results of typeof and NaN checks.
 * WHY:   Basic type knowledge that is used in everyday validation code.
 * HOW:
 *   1. Print typeof for several values.
 *   2. Compare NaN with itself and with the helper functions.
 *   3. Show the correct checks.
 * EDGE CASES: arrays, functions, classes, undeclared names, includes vs indexOf.
 */

// STEP 1: typeof for common values.
console.log("1. typeof null:", typeof null);
console.log("2. typeof undefined:", typeof undefined);
console.log("3. typeof NaN:", typeof NaN);
console.log("4. typeof []:", typeof []);
console.log("5. typeof class:", typeof class A {});
console.log("6. typeof notDeclared:", typeof notDeclared);
console.log("7. typeof typeof 1:", typeof typeof 1);

// STEP 2: NaN is never equal to itself.
// Analogy: a "not a valid number" sign that no other sign matches.
// COMMON MISTAKE: x === NaN is always false.
console.log("8. NaN === NaN:", NaN === NaN);
console.log("9. 0 / 0:", 0 / 0, "and", "abc" * 2);

// STEP 3: the global isNaN converts first, Number.isNaN does not.
console.log("10. isNaN('abc'):", isNaN("abc"));
console.log("11. Number.isNaN('abc'):", Number.isNaN("abc"));
console.log("12. Number.isNaN(NaN):", Number.isNaN(NaN), "| Object.is:", Object.is(NaN, NaN));

// STEP 4: includes treats NaN as equal to itself, indexOf does not.
console.log("13. includes vs indexOf:", [NaN].includes(NaN), [NaN].indexOf(NaN));

// STEP 5: the reliable checks.
// INTERVIEW TIP: x === null, Number.isNaN(x), Array.isArray(x).
const value = null;
console.log("14. is null:", value === null, "| is array:", Array.isArray([]));
console.log("15. is object (wrong):", typeof value === "object");
