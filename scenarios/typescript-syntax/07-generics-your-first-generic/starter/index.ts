// Fix the TODOs, press Run (all lines PASS) and Check types (no errors).
// Do not edit the CHECKS block at the bottom.

// TODO 1: make it generic: `function last<T>(items: T[]): T | undefined`
// It also returns the FIRST item right now. It should return the LAST one.
function last(items: any[]): any {
  return items[0];
}

// TODO 2: make the interface generic: `interface Box<T> { value: T }`
interface Box {
  value: any;
}

// TODO 3: `function makeBox<T>(value: T): Box<T>`
function makeBox(value: any): Box {
  return { value };
}

// TODO 4: add a constraint: `<T extends { length: number }>(a: T, b: T): T`
// And return the one with the larger length (it returns `a` every time now).
function longest(a: any, b: any): any {
  return a;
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
