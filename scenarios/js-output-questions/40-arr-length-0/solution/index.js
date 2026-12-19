/**
 * WHAT:  Compares `arr.length = 0` with `arr = []` and shows how length behaves.
 * WHY:   Tests references vs. values and in-place mutation.
 * HOW:
 *   1. `length` is a writable property of arrays.
 *   2. Shrinking it deletes, growing it creates holes.
 *   3. Reassigning a variable never changes the old array.
 * EDGE CASES: sparse arrays, RangeError for invalid lengths.
 */

// STEP 1: shrinking the length deletes elements from the end.
const a = [1, 2, 3, 4];
const ref = a;
a.length = 2;
console.log("1.", a);

// STEP 2: growing the length adds empty slots (holes), not undefined values.
a.length = 4;
console.log("2.", a);

// STEP 3: length = 0 empties the SAME array. `ref` points to it, so it is empty too.
a.length = 0;
console.log("3.", a, ref === a, ref);

// STEP 4: reassigning gives the variable a NEW array. `alias` keeps the old one.
// COMMON MISTAKE: expecting alias to be [] as well.
let b = [1, 2, 3];
const alias = b;
b = [];
console.log("4.", alias, b);

// STEP 5: length = 0 changes the shared array, so the alias sees it.
// INTERVIEW TIP: say "same reference, mutated in place".
const c = [1, 2, 3];
const alias2 = c;
c.length = 0;
console.log("5.", alias2);

// STEP 6: writing past the end creates a sparse array.
const d = [1, 2, 3];
d[5] = 6;
console.log("6.", d.length, d);

// STEP 7: invalid lengths throw a RangeError.
try {
  [].length = -1;
} catch (error) {
  console.log("7.", error.constructor.name);
}

// STEP 8: splice(0) also empties in place, and it returns the removed items.
const e = [1, 2, 3];
const removed = e.splice(0);
console.log("8.", e, removed);
