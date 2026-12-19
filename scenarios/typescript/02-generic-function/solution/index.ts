/**
 * WHAT:  Two generic helper functions: firstItem and pluck.
 * WHY:   Generics are the heart of TypeScript. Interviewers ask for this to see if
 *        you can keep types precise without using `any`.
 * HOW:
 *   1. Add a type parameter <T> and use it in the argument AND the return type.
 *   2. For pluck, add a second parameter K that must be a key of T.
 *   3. Return T[K][] so the array has the exact property type.
 * EDGE CASES: empty array (undefined), key that does not exist (compile error).
 */

// STEP 1: <T> is a variable for a type. T is inferred from the argument.
// Analogy: a labelled box "box of T": what comes out is what went in.
function firstItem<T>(items: T[]): T | undefined {
  // COMMON MISTAKE: returning T only. An empty array gives undefined, so say so.
  return items[0];
}

// STEP 2: two type variables. K is limited to the real keys of T.
// INTERVIEW TIP: say "K extends keyof T" out loud and explain it prevents typos.
function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  // STEP 3: T[K] means "the type of property K on T".
  return items.map((item) => item[key]);
}

const people = [
  { name: "Asha", age: 31 },
  { name: "Ben", age: 28 },
];

console.log("1. first number:", firstItem([10, 20, 30]));
console.log("2. first string:", firstItem(["a", "b"]));
console.log("3. empty:", firstItem([]));
console.log("4. names:", pluck(people, "name"));
console.log("5. ages:", pluck(people, "age"));

// pluck(people, "salary"); // <- compile error: "salary" is not a key of the person type
