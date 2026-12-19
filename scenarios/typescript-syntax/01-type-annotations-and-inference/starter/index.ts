// Fix the TODOs, press Run (all lines PASS) and Check types (no errors).
// Do not edit the CHECKS block at the bottom.

// TODO 1: `any` switches checking off. Annotate `score` as a number: `let score: number = ...`
// Also store the NUMBER 10, not the string "10".
let score: any = "10";
score += 5;

// TODO 2: this is annotated as a wide `string`. Remove the annotation so
// `const` infers the exact literal type "north".
const direction: string = "north";

// TODO 3: `let` widens to `string`. Annotate with a union: `: "light" | "dark"`.
let theme = "light";
theme = "dark";

// TODO 4: declared with no value, so annotate it: `let winner: string;`
let winner: any;
winner = 42; // TODO: assign the name "Asha" instead

// TODO 5: remove `: any` so TypeScript infers `number[]` from the values.
const prices: any = [9.5, 20, 5.5];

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
