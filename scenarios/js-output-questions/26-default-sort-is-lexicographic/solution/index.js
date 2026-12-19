/**
 * WHAT:  Demonstrates the default (string based) behaviour of Array.prototype.sort.
 * WHY:   A very common bug and a classic "what does this print" question.
 * HOW:
 *   1. With no compare function every item is turned into a string.
 *   2. Strings are compared by UTF-16 code units.
 *   3. A compare function `(a, b) => a - b` gives numeric order.
 * EDGE CASES: undefined goes last, uppercase before lowercase, in-place mutation.
 */

// STEP 1: default sort on numbers. They are compared as strings:
// "1" < "10" < "100" < "25" < "9".
// COMMON MISTAKE: expecting [1, 9, 10, 25, 100].
console.log("1.", [10, 9, 1, 100, 25].sort());

// STEP 2: the fix. A compare function returns a number.
// Negative means "a first", positive means "b first".
console.log("2.", [10, 9, 1, 100, 25].sort((a, b) => a - b));

// STEP 3: strings sort by code unit, so uppercase letters (65-90)
// come before lowercase letters (97-122).
console.log("3.", ["b", "a", "C", "B"].sort());

// STEP 4: undefined is always placed at the end.
console.log("4.", [undefined, 3, 1, undefined, 2].sort());

// STEP 5: sort mutates the array and returns the SAME array.
const original = [3, 1, 2];
const sorted = original.sort();
// INTERVIEW TIP: this is why you copy state before sorting in React.
console.log("5.", sorted === original, original);

// STEP 6: copy first to keep the original order.
const nums = [3, 1, 2];
const copy = [...nums].sort((a, b) => b - a);
console.log("6.", nums, copy);

// STEP 7: negative numbers as strings: "-1" < "-2" < "0" < "3".
console.log("7.", [-1, -2, 0, 3].sort());
