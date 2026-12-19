/**
 * WHAT:  Five variables with the right types: an annotation, a literal const,
 *        a restricted `let`, a declared-later variable and an inferred array.
 * WHY:   Interviewers check that you know when to write a type and when to let
 *        TypeScript infer it, and that you avoid `any`.
 * HOW:
 *   1. Annotate with `name: Type` when there is no value or you want it wider/narrower.
 *   2. Skip the annotation when an initial value already tells TypeScript the type.
 *   3. Use a union of literals to restrict a `let` variable.
 * EDGE CASES: `let` widens literals to `string`; `const` does not.
 */

// STEP 1: an explicit annotation. Now `score = "twelve"` is a compile error.
// COMMON MISTAKE: leaving `any` here. Nothing would ever be reported.
let score: number = 10;
score += 5;

// STEP 2: no annotation. `const` infers the exact literal type "north".
// INTERVIEW TIP: say "const keeps the literal, let widens to string".
const direction = "north";

// STEP 3: `let` would widen to `string`, so we write a union of literals.
let theme: "light" | "dark" = "light";
theme = "dark";

// STEP 4: no initial value, so inference has nothing to use: annotate it.
let winner: string;
winner = "Asha";

// STEP 5: inference again. TypeScript sees numbers and infers number[].
// Analogy: the shop assistant writes the label for you; you do not repeat it.
const prices = [9.5, 20, 5.5];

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

// never called: it only exists so tsc can prove the types are tight.
// (Inside a function, `typeof theme` is the declared type, not the narrowed one.)
function typeOnly(): void {
  // compile-time checks: the starter fails to compile until the types are right
  type _1 = Expect<Equal<typeof score, number>>;
  type _2 = Expect<Equal<typeof direction, "north">>;
  type _3 = Expect<Equal<typeof theme, "light" | "dark">>;
  type _4 = Expect<Equal<typeof winner, string>>;
  type _5 = Expect<Equal<typeof prices, number[]>>;

  // @ts-expect-error: a string is not a number
  score = "twelve";
  // @ts-expect-error: "blue" is not an allowed theme
  theme = "blue";
  // @ts-expect-error: a number is not a string
  winner = 7;
}

// runtime checks
check("score is the number 15 (10 + 5)", score === 15);
check('direction is "north"', direction === "north");
check('theme ends as "dark"', String(theme) === "dark");
check('winner is "Asha"', winner === "Asha");
check("prices holds 3 numbers that add up to 35", prices.length === 3 && prices.reduce((a: number, b: number) => a + b, 0) === 35);
console.log(`${passed}/${total} checks passed`);
