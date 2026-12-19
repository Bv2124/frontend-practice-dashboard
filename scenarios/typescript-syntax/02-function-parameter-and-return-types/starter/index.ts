// Fix the TODOs, press Run (all lines PASS) and Check types (no errors).
// Do not edit the CHECKS block at the bottom.

// TODO 1: annotate the parameters and the return type: `(a: number, b: number): number`
function add(a, b) {
  return a + b;
}

// TODO 2: give `greeting` a default value so callers may skip it: `greeting = "Hello"`
function greet(name: string, greeting: string): string {
  return `${greeting}, ${name}!`;
}

// TODO 3: make `last` optional with `?`. Inside, it can be undefined.
function initials(first: string, last: string): string {
  const lastInitial = last ? last[0] : "";
  return (first[0] + lastInitial).toUpperCase();
}

// TODO 4: this function returns nothing, so annotate `: void` and remove the `return`.
const lines: string[] = [];
function log(message: string) {
  lines.push(message);
  return lines.length;
}

// TODO 5: type the arrow function: `(n: number): number => ...`
const double = (n) => n * 2;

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
type _1 = Expect<Equal<Parameters<typeof add>, [number, number]>>;
type _2 = Expect<Equal<ReturnType<typeof add>, number>>;
type _3 = Expect<Equal<Parameters<typeof greet>, [string, string?]>>;
type _4 = Expect<Equal<Parameters<typeof initials>, [string, string?]>>;
type _5 = Expect<Equal<ReturnType<typeof log>, void>>;
type _6 = Expect<Equal<typeof double, (n: number) => number>>;

// never called: it only exists so tsc proves wrong calls are rejected
function typeOnly(): void {
  // @ts-expect-error: a string is not a number
  add("1", 2);
  // @ts-expect-error: greeting must be a string
  greet("Asha", 42);
  // @ts-expect-error: the first name is required
  initials();
  // @ts-expect-error: double takes a number
  double("4");
}

// runtime checks
check("add(2, 3) is 5", add(2, 3) === 5);
check('greet("Asha") is "Hello, Asha!"', greet("Asha") === "Hello, Asha!");
check('greet("Ben", "Hi") is "Hi, Ben!"', greet("Ben", "Hi") === "Hi, Ben!");
check('initials("asha", "rao") is "AR"', initials("asha", "rao") === "AR");
check('initials("asha") is "A"', initials("asha") === "A");
const logged: unknown = log("hello");
check("log stores the message and returns nothing", lines.includes("hello") && logged === undefined);
check("double(21) is 42", double(21) === 42);
console.log(`${passed}/${total} checks passed`);
