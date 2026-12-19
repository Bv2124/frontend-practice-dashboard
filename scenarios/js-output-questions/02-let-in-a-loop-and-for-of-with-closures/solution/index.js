/**
 * WHAT:  Per-iteration bindings of let / const in loops, seen through arrays of closures.
 * WHY:   Goes one level deeper than the classic var vs let timer question.
 * HOW:
 *   1. Push a closure into an array on every lap.
 *   2. Call them all AFTER the loop and print what each one remembers.
 *   3. Compare let, var, a changed loop variable, and for...of with const.
 * EDGE CASES: changing the loop variable inside the body of a let loop.
 */

// STEP 1: let gives one binding per lap. Each closure keeps its own i.
// Analogy: every lap gets its own sticky note.
const letFns = [];
for (let i = 0; i < 3; i++) {
  letFns.push(() => i);
}
console.log("1. let closures:", letFns.map((f) => f()).join(","));

// STEP 2: var has ONE binding shared by every closure.
// COMMON MISTAKE: expecting 0,1,2 here. The loop ended with k === 3.
const varFns = [];
for (var k = 0; k < 3; k++) {
  varFns.push(() => k);
}
console.log("2. var closures:", varFns.map((f) => f()).join(","));

// STEP 3: change the loop variable inside the body.
// Lap 1: i = 0, body makes it 1 (closure A keeps THIS binding).
// Before lap 2 the value 1 is copied to a new binding, then the header does i++ -> 2.
// Lap 2: i = 2, body makes it 3 (closure B keeps this binding).
// The value 3 is copied, header makes it 4, 4 < 3 is false, loop ends.
// INTERVIEW TIP: say "the value is copied to the next binding BEFORE the update runs".
const bumped = [];
for (let i = 0; i < 3; i++) {
  bumped.push(() => i);
  i++;
}
console.log("3. let with i++ in body:", bumped.map((f) => f()).join(","));

// STEP 4: for...of with const also creates a new binding per lap.
const names = ["ann", "bob", "cy"];
const getters = [];
for (const name of names) {
  getters.push(() => name);
}
console.log("4. for...of const:", getters.map((f) => f()).join(","));

// STEP 5: each closure owns its binding, so ++n only changes its own copy.
const counters = [];
for (let n = 0; n < 2; n++) {
  counters.push(() => ++n);
}
console.log("5. private state:", counters[0](), counters[0](), counters[1]());

// STEP 6: const in a classic for header: fine until the update runs.
try {
  for (const c = 0; c < 2; c++) {
    console.log("6. first lap runs, c is", c);
  }
} catch (e) {
  console.log("7.", e.name + ":", e.message);
}
