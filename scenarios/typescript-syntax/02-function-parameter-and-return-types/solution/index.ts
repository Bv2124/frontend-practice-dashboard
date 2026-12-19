/**
 * WHAT:  Five small functions with typed parameters and return types:
 *        required, default, optional, void and an arrow function.
 * WHY:   Interviewers want to see you write a clear function contract and know
 *        `?`, default values and `void`.
 * HOW:
 *   1. Annotate each parameter: `name: Type`.
 *   2. Annotate the return type after the parentheses: `): Type`.
 *   3. `?` or a default value makes a parameter optional for callers.
 *   4. Use `void` for a function that returns nothing.
 * EDGE CASES: an optional parameter can be undefined inside the function.
 */

// STEP 1: typed parameters and a typed return value.
// COMMON MISTAKE: leaving `a` and `b` untyped. Strict mode reports implicit `any`.
function add(a: number, b: number): number {
  return a + b;
}

// STEP 2: a default value makes the argument optional. The type is inferred (string).
// Analogy: the vending machine adds sugar for you unless you press another button.
function greet(name: string, greeting = "Hello"): string {
  return `${greeting}, ${name}!`;
}

// STEP 3: `last?: string` is optional, so inside it is string | undefined.
// INTERVIEW TIP: say "I narrow the optional parameter before using it".
function initials(first: string, last?: string): string {
  const lastInitial = last ? last[0] : "";
  return (first[0] + lastInitial).toUpperCase();
}

// STEP 4: `void` means "no useful return value". The function is called for its side effect.
const lines: string[] = [];
function log(message: string): void {
  lines.push(message);
}

// STEP 5: same annotations on an arrow function.
const double = (n: number): number => n * 2;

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
