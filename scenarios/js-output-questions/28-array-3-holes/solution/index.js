/**
 * WHAT:  Shows how sparse arrays (holes) behave with common array methods.
 * WHY:   Classic trap when people create "an array of N items" with Array(N).
 * HOW:
 *   1. Array(3) sets length 3 and creates NO elements.
 *   2. Iteration methods skip missing indexes.
 *   3. Array.from, spread and fill create real values.
 * EDGE CASES: shared references with fill, `in` operator, Object.keys.
 */

// STEP 1: look at the holes. Node prints them as "empty items".
const a = Array(3);
console.log("1.", a);
console.log("2.", a.length);

// STEP 2: map skips holes, so the callback never runs.
// COMMON MISTAKE: expecting [0, 1, 2].
console.log("3.", a.map((_, i) => i));

// STEP 3: Array.from and spread read every index (missing ones give undefined).
console.log("4.", Array.from(a, (_, i) => i));
console.log("5.", [...a].map((_, i) => i));

// STEP 4: fill writes a value into every slot.
console.log("6.", Array(3).fill(0));

// STEP 5: forEach skips the hole in the middle: only 2 visits.
let visited = 0;
[1, , 3].forEach(() => visited++);
console.log("7. visited:", visited);

// STEP 6: a hole is not the same as undefined.
// Index 1 does not exist, so `in` says false and Object.keys skips it.
console.log("8.", 1 in [1, , 3]);
console.log("9.", Object.keys([1, , 3]));

// STEP 7: join treats holes as empty strings: "" + "-" + "" + "-" + "".
console.log("10.", Array(3).join("-"));

// STEP 8: fill copies the same reference into every slot.
// INTERVIEW TIP: say "fill shares one object", then show Array.from as the fix.
const grid = Array(2).fill([]);
grid[0].push("x");
console.log("11.", grid);

// Fix: a factory function creates a new inner array per slot.
const safeGrid = Array.from({ length: 2 }, () => []);
safeGrid[0].push("x");
console.log("12.", safeGrid);
