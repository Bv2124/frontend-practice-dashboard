// Fix the TODOs, press Run (all lines PASS) and Check types (no errors).
// Do not edit the CHECKS block at the bottom.

// TODO 1: `string` accepts any text, even typos. Make it a union of literals:
//   type Theme = "light" | "dark";
type Theme = string;

function toggle(theme: Theme): Theme {
  return theme === "light" ? "dark" : "light";
}

// TODO 2: an id may be a string OR a number: `string | number`
type Id = string;

function describeId(id: Id): string {
  return `#${id}`;
}

// TODO 3: this returns a name or nothing. Annotate `: string | null` and
// return `null` (not undefined) when the user does not exist.
const users = new Map<number, string>([[1, "Asha"]]);
function findUser(id: number): any {
  return users.get(id);
}

// TODO 4: only these status codes are allowed: `200 | 404 | 500`
type Status = number;
const notFound: Status = 400; // TODO: this should be 404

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
