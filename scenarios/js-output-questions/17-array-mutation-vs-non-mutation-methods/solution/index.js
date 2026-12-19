/**
 * WHAT:  Which array methods mutate the original array and which return a new one.
 * WHY:   Mutation bugs are the top cause of broken React state and shared data.
 * HOW:
 *   1. Start with one array and call methods one by one.
 *   2. Print the array after each call.
 *   3. Note the return values (same array, new array, length, removed items).
 * EDGE CASES: const does not prevent mutation, sort returns the same reference.
 */

const nums = [3, 1, 2];

// STEP 1: sort mutates AND returns the same array.
const sorted = nums.sort((a, b) => a - b);
console.log("1. sorted:", sorted.join(","), "| same array?", sorted === nums);

// STEP 2: slice copies (no mutation). splice edits.
const firstTwo = nums.slice(0, 2);
console.log("2. slice:", firstTwo.join(","), "| nums:", nums.join(","));

// COMMON MISTAKE: mixing up slice and splice.
const removed = nums.splice(1, 1);
console.log("3. splice removed:", removed.join(","), "| nums:", nums.join(","));

// STEP 3: push returns the NEW LENGTH, not the array.
const length = nums.push(9);
console.log("4. push returned:", length, "| nums:", nums.join(","));

// STEP 4: reverse mutates and returns the same array.
console.log("5. reverse:", nums.reverse().join(","), "| nums:", nums.join(","));

// STEP 5: non-mutating: map, concat, toSorted. nums stays the same.
// Analogy: editing a copy of the document.
const doubled = nums.map((n) => n * 2);
const joined = nums.concat([100]);
const ascending = nums.toSorted((a, b) => a - b);
console.log("6. map:", doubled.join(","), "| concat:", joined.join(","));
console.log("7. toSorted:", ascending.join(","), "| nums:", nums.join(","));

// STEP 6: forEach returns undefined, map returns an array.
console.log("8. forEach returns:", nums.forEach(() => {}));

// STEP 7: const does not freeze the array.
// INTERVIEW TIP: const protects the variable, not the value.
const list = [];
list.push("still allowed");
console.log("9. const list:", list.join(","));
