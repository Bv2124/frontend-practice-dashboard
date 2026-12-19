/**
 * WHAT:  Shows exactly when a destructuring default value is used.
 * WHY:   Interviewers check that you know "undefined only", not "any falsy value".
 * HOW:
 *   1. Destructuring reads each value.
 *   2. If the value is `undefined`, the default expression runs.
 *   3. Any other value (even null, 0, "") is kept as it is.
 * EDGE CASES: lazy evaluation, parameter default `= {}`, array holes.
 */

// STEP 1: object destructuring. Each source value decides if the default is used.
const { a = 1, b = 2, c = 3, d = 4 } = { a: undefined, b: null, c: 0 };

// `a` is explicitly undefined, so the default 1 is used.
console.log("1. a:", a);
// COMMON MISTAKE: expecting 2. `null` is a real value, so no default.
console.log("2. b:", b);
// `0` is falsy but it is not undefined, so it is kept.
console.log("3. c:", c);
// `d` does not exist in the object, so it is undefined and the default 4 is used.
console.log("4. d:", d);

// STEP 2: array destructuring works by position.
// Slot 0 is undefined (default 10), slot 1 is null (kept),
// slot 2 does not exist (undefined, default 30).
const [x = 10, y = 20, z = 30] = [undefined, null];
console.log("5.", x, y, z);

// STEP 3: defaults on function parameters.
// The `= {}` means "if no argument is passed, destructure an empty object".
function greet({ name = "guest", age } = {}) {
  return `${name} (${age})`;
}
// INTERVIEW TIP: without `= {}` this call would throw a TypeError.
console.log("6.", greet());
// An explicit `name: undefined` also triggers the default. `age` has none.
console.log("7.", greet({ name: undefined, age: 5 }));

// STEP 4: defaults are lazy. The expression runs only when needed.
let calls = 0;
const next = () => ++calls;
// `p` exists, so its default never runs. `q` and `r` each call next() once.
const { p = next(), q = next(), r = next() } = { p: 1 };
console.log("8. lazy defaults:", calls, p, q, r);
