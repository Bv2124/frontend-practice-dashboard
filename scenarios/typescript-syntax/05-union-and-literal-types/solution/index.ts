/**
 * WHAT:  Union and literal types: a theme, an id, a maybe-missing value and status codes.
 * WHY:   Interviewers ask why `"light" | "dark"` beats `string`, and how you model
 *        "might be missing" with `T | null`.
 * HOW:
 *   1. Join allowed types or values with `|`.
 *   2. Name the union with a `type` alias and reuse it.
 *   3. Use `T | null` for a value that may not exist.
 * EDGE CASES: values outside the union are compile errors; null must be handled by callers.
 */

// STEP 1: a union of string literals. Only these two values are allowed.
// COMMON MISTAKE: `type Theme = string` accepts "blue" and every typo.
type Theme = "light" | "dark";

function toggle(theme: Theme): Theme {
  return theme === "light" ? "dark" : "light";
}

// STEP 2: a union of types. Using `${id}` works because both members print.
// Analogy: a drop-down menu with two options.
type Id = string | number;

function describeId(id: Id): string {
  return `#${id}`;
}

// STEP 3: `string | null` means "a name, or nothing". The caller must check.
// INTERVIEW TIP: say "strict null checks force callers to handle the missing case".
const users = new Map<number, string>([[1, "Asha"]]);
function findUser(id: number): string | null {
  return users.get(id) ?? null;
}

// STEP 4: numeric literals work the same way as string literals.
type Status = 200 | 404 | 500;
const notFound: Status = 404;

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
type _1 = Expect<Equal<Theme, "light" | "dark">>;
type _2 = Expect<Equal<ReturnType<typeof toggle>, Theme>>;
type _3 = Expect<Equal<Id, string | number>>;
type _4 = Expect<Equal<ReturnType<typeof findUser>, string | null>>;
type _5 = Expect<Equal<Status, 200 | 404 | 500>>;

// never called: it only exists so tsc proves invalid values are rejected
function typeOnly(): void {
  // @ts-expect-error: "blue" is not a Theme
  toggle("blue");
  // @ts-expect-error: a boolean is not a string or number
  describeId(true);
  // @ts-expect-error: null is not a string
  const name: string = findUser(1);
  // @ts-expect-error: 201 is not an allowed Status
  const created: Status = 201;
}

// runtime checks
check('toggle("light") is "dark"', toggle("light") === "dark");
check('toggle("dark") is "light"', toggle("dark") === "light");
check('describeId(7) is "#7"', describeId(7) === "#7");
check('describeId("ab") is "#ab"', describeId("ab") === "#ab");
check('findUser(1) is "Asha"', findUser(1) === "Asha");
check("findUser(99) is null", findUser(99) === null);
check("notFound is 404", notFound === 404);
console.log(`${passed}/${total} checks passed`);
