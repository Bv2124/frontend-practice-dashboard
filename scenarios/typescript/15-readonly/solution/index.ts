/**
 * WHAT:  `readonly` properties, readonly arrays, Readonly<T> vs a deep version, and
 *        non-mutating helpers. Plus Object.freeze for runtime protection.
 * WHY:   Immutability is the backbone of React state and Redux. Interviewers ask whether
 *        you know what readonly really guarantees (and what it does not).
 * HOW:
 *   1. Mark properties and array parameters readonly.
 *   2. Return NEW arrays / objects instead of mutating.
 *   3. Write DeepReadonly<T> because Readonly<T> is shallow.
 *   4. Use Object.freeze when you need a runtime guard.
 * EDGE CASES: nested objects, sort() mutating, passing a mutable array to a readonly parameter.
 */

// STEP 1: readonly properties can be set when the object is created, never afterwards.
// Analogy: a "do not touch" sign on a museum exhibit.
interface Point {
  readonly x: number;
  readonly y: number;
}

// STEP 2: a readonly array parameter promises "I will only READ this".
// INTERVIEW TIP: callers can pass number[] OR readonly number[], so it is the more flexible type.
function sum(numbers: readonly number[]): number {
  // numbers.push(1); // <- compile error: push does not exist on readonly number[]
  return numbers.reduce((total, n) => total + n, 0);
}

// STEP 3: return a new array. The spread copies, the original is untouched.
// COMMON MISTAKE: tags.push(tag) mutates the caller's array. React would not see a change.
function addTag(tags: readonly string[], tag: string): readonly string[] {
  return [...tags, tag];
}

interface Settings {
  theme: string;
  tags: string[];
  profile: { name: string; age: number };
}

// STEP 4: DeepReadonly recurses. Readonly<T> only protects the first level.
type DeepReadonly<T> = T extends (infer U)[]
  ? readonly DeepReadonly<U>[]
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;

// STEP 5: sort() mutates, so copy first. The readonly type makes the compiler remind you.
function sortedCopy(items: readonly number[]): number[] {
  return [...items].sort((a, b) => a - b);
}

const p: Point = { x: 1, y: 2 };
const original = ["a"];
const added = addTag(original, "b");
const shallow: Readonly<Settings> = { theme: "dark", tags: ["x"], profile: { name: "Asha", age: 30 } };
shallow.profile.age = 31; // allowed: Readonly<T> is SHALLOW, nested objects stay mutable
const deep: DeepReadonly<Settings> = { theme: "dark", tags: ["x"], profile: { name: "Asha", age: 30 } };
const numbers = [3, 1, 2];
const sorted = sortedCopy(numbers);

// STEP 6: readonly is compile-time only. Object.freeze is the runtime guard.
const frozen = Object.freeze({ level: 1 });

console.log("1. point:", p);
console.log("2. sum:", sum([1, 2, 3]), sum(Object.freeze([4, 5]) as readonly number[]));
console.log("3. addTag:", added, "original:", original);
console.log("4. shallow age:", shallow.profile.age, "deep:", deep.profile.age);
console.log("5. sorted:", sorted, "original:", numbers);
try {
  // The cast hides the readonly from the compiler to prove the RUNTIME behaviour.
  (frozen as { level: number }).level = 2;
} catch {
  // in strict mode a frozen object throws; in sloppy mode it fails silently
}
console.log("6. frozen level:", frozen.level);

// STEP 7: the compiler must reject every mutation attempt below.
function compileTimeChecks(list: readonly number[]): void {
  // @ts-expect-error x is readonly
  p.x = 5;
  // @ts-expect-error readonly arrays have no push
  list.push(4);
  // @ts-expect-error DeepReadonly also protects nested properties
  deep.profile.age = 1;
  // @ts-expect-error a readonly array is not assignable to a mutable one
  const mutable: number[] = list;
  void mutable;
}
void compileTimeChecks;

export {};
