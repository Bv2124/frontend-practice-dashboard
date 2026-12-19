/**
 * WHAT:  Your first generics: a generic function, a generic interface and a constraint.
 * WHY:   Generics are the heart of reusable typed code; interviewers ask how they
 *        differ from `any` and what `extends` does inside <>.
 * HOW:
 *   1. Add <T> after the name and use T in the parameters AND the return type.
 *   2. Make the interface generic so Box<number> and Box<string> are different types.
 *   3. Add `extends { length: number }` when the function needs a member of T.
 * EDGE CASES: empty array (undefined); a value without `length` (compile error).
 */

// STEP 1: <T> is a type variable. T is inferred from the argument.
// Analogy: a labelled box. "box of numbers" in, a number comes out.
// COMMON MISTAKE: `any` here would return `any` and lose the element type.
function last<T>(items: T[]): T | undefined {
  return items[items.length - 1];
}

// STEP 2: a generic interface. Box<number> and Box<string> come from one definition.
interface Box<T> {
  value: T;
}

// STEP 3: the same T links the argument and the result: makeBox(42) is a Box<number>.
function makeBox<T>(value: T): Box<T> {
  return { value };
}

// STEP 4: a constraint. T may be any type that has at least a numeric `length`.
// INTERVIEW TIP: say "extends here means 'has at least this shape'".
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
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
const lastNum = last([1, 2, 3]);
const lastStr = last(["a", "b"]);
const boxedNum = makeBox(42);
const boxedStr = makeBox("hi");
const words: string[] = ["abc", "de"];
const longerStr = longest(words[0], words[1]);
const longerArr = longest([1, 2], [1]);
type _1 = Expect<Equal<typeof lastNum, number | undefined>>;
type _2 = Expect<Equal<typeof lastStr, string | undefined>>;
type _3 = Expect<Equal<typeof boxedNum, Box<number>>>;
type _4 = Expect<Equal<typeof boxedStr, Box<string>>>;
type _5 = Expect<Equal<typeof longerStr, string>>;
type _6 = Expect<Equal<typeof longerArr, number[]>>;

// never called: it only exists so tsc proves wrong uses are rejected
function typeOnly(): void {
  // @ts-expect-error: a number has no length
  longest(1, 2);
  // @ts-expect-error: a Box<string> cannot hold a number
  const wrong: Box<string> = makeBox(5);
  // @ts-expect-error: number | undefined is not a number
  const n: number = last([1, 2, 3]);
}

// runtime checks
check("last([1, 2, 3]) is 3", last([1, 2, 3]) === 3);
check("last([]) is undefined", last([]) === undefined);
check('makeBox("hi").value is "hi"', makeBox("hi").value === "hi");
check('longest("abc", "de") is "abc"', longest("abc", "de") === "abc");
check("longest([1], [1, 2]) has length 2", longest([1], [1, 2]).length === 2);
console.log(`${passed}/${total} checks passed`);
