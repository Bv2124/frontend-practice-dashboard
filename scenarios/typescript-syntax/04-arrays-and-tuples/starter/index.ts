// Fix the TODOs, press Run (all lines PASS) and Check types (no errors).
// Do not edit the CHECKS block at the bottom.

// TODO 1: this array should only hold strings. Annotate `: string[]` and
// remove the number that does not belong.
const names: any[] = ["Asha", "Ben", 42];

// TODO 2: type it with the generic spelling: `Array<number>`
const scores: any = [90, 72, 85];

// TODO 3: nobody should push to this list: `readonly string[]`
const weekdays: string[] = ["Mon", "Tue", "Wed", "Thu", "Fri"];

// TODO 4: a tuple has a fixed shape: `[string, number]`.
// Then fix the value so it is the NUMBER 31, not the string "31".
const entry: (string | number)[] = ["age", "31"];
const [key, value] = entry;

// TODO 5: annotate the return type as a tuple: `): [number, number]`
function minMax(nums: number[]) {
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
