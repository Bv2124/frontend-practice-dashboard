/**
 * WHAT:  Typed arrays, a read-only array, a tuple and a function returning a tuple.
 * WHY:   Array and tuple syntax is everyday TypeScript; interviewers ask about
 *        `T[]` vs `Array<T>`, tuples and `readonly`.
 * HOW:
 *   1. `Type[]` or `Array<Type>` for lists of one kind.
 *   2. `readonly Type[]` for lists that must not be changed.
 *   3. `[A, B]` for a fixed-length pair where position matters.
 *   4. Annotate a function's tuple return type, or inference widens it to an array.
 * EDGE CASES: tuple index out of range; pushing the wrong item type.
 */

// STEP 1: an array of strings. The stray number is gone: it was a bug.
// COMMON MISTAKE: `any[]` accepts anything, so the number slipped in.
const names: string[] = ["Asha", "Ben"];

// STEP 2: the generic spelling. `Array<number>` and `number[]` are the same type.
const scores: Array<number> = [90, 72, 85];

// STEP 3: `readonly` removes push/pop/sort from the type.
// Analogy: a sealed bag. You can look and take, but not add.
const weekdays: readonly string[] = ["Mon", "Tue", "Wed", "Thu", "Fri"];

// STEP 4: a tuple: fixed length, a type per position. The value is the number 31.
// INTERVIEW TIP: say "like React's useState: [state, setState]".
const entry: [string, number] = ["age", 31];
const [key, value] = entry;

// STEP 5: annotate the tuple return type. Inferred, it would be number[].
function minMax(nums: number[]): [number, number] {
  return [Math.min(...nums), Math.max(...nums)];
}

// =============================================================
// CHECKS (do not edit below this line)
// =============================================================
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;

let passed = 0;
let total = 0;
function check(name: string, ok: boolean): void {
  total += 1;
  if (ok) passed += 1;
  console.log(`${ok ? "PASS" : "FAIL"} ${total}. ${name}`);
}
// compile-time checks: the starter fails to compile until the types are right
type _1 = Expect<Equal<typeof names, string[]>>;
type _2 = Expect<Equal<typeof scores, Array<number>>>;
type _3 = Expect<Equal<typeof weekdays, readonly string[]>>;
type _4 = Expect<Equal<typeof entry, [string, number]>>;
type _5 = Expect<Equal<ReturnType<typeof minMax>, [number, number]>>;

// never called: it only exists so tsc proves wrong items are rejected
function typeOnly(): void {
  // @ts-expect-error: a number is not a string
  names.push(1);
  // @ts-expect-error: a string is not a number
  scores.push("x");
  // @ts-expect-error: a readonly array has no push
  weekdays.push("Sat");
  // @ts-expect-error: the tuple is [string, number], not [string, string]
  const bad: [string, number] = ["age", "31"];
  // @ts-expect-error: a 2-item tuple has no index 2
  entry[2];
}

// runtime checks
check("names holds only strings", names.every((n: unknown) => typeof n === "string"));
check("scores has 3 items", scores.length === 3);
check("weekdays has 5 days", weekdays.length === 5);
check("entry is [\"age\", 31] and value + 1 is 32", key === "age" && value + 1 === 32);
const [min, max] = minMax([4, 9, 1]);
check("minMax([4, 9, 1]) is [1, 9]", min === 1 && max === 9);
console.log(`${passed}/${total} checks passed`);
