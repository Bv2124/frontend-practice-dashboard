// Fix the TODOs, press Run (all lines PASS) and Check types (no errors).
// Do not edit the CHECKS block at the bottom.

// TODO 1: a `string | number` has only the members both have.
// Narrow with typeof, then use the right method in each branch:
//   if (typeof v === "string") { return v.toUpperCase(); }
//   return v.toFixed(2);
function formatValue(v: string | number): string {
  return v.toUpperCase();
}

// TODO 2: narrow away null first: `if (text === null) { return "(nothing)"; }`
function shout(text: string | null): string {
  return text.toUpperCase();
}

// TODO 3: use the `in` operator: `if ("swim" in pet) { return pet.swim(); }`
type Fish = { swim: () => string };
type Bird = { fly: () => string };
function move(pet: Fish | Bird): string {
  return pet.swim();
}

// TODO 4: `name` may be undefined. Narrow with truthiness: `if (name) { ... }`
function greet(name?: string): string {
  return `Hello, ${name.trim()}!`;
}

// =============================================================
// CHECKS (do not edit below this line)
// =============================================================
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;

let passed = 0;
let total = 0;
function check(name: string, test: () => boolean): void {
  total += 1;
  let ok = false;
  try {
    ok = test();
  } catch {
    ok = false; // a function that throws counts as a failure
  }
  if (ok) passed += 1;
  console.log(`${ok ? "PASS" : "FAIL"} ${total}. ${name}`);
}

// never called: it only exists so tsc proves the signatures stay tight
function typeOnly(): void {
  // @ts-expect-error: a boolean is not a string or number
  formatValue(true);
  // @ts-expect-error: undefined is not allowed, only null
  shout(undefined);
  // @ts-expect-error: neither a Fish nor a Bird
  move({ run: () => "x" });
}
type _1 = Expect<Equal<Parameters<typeof formatValue>, [string | number]>>;
type _2 = Expect<Equal<Parameters<typeof shout>, [string | null]>>;
type _3 = Expect<Equal<Parameters<typeof move>, [Fish | Bird]>>;
type _4 = Expect<Equal<Parameters<typeof greet>, [string?]>>;

// runtime checks (a function that throws counts as a failure)
const fish: Fish = { swim: () => "swims" };
const bird: Bird = { fly: () => "flies" };
check('formatValue("abc") is "ABC"', () => formatValue("abc") === "ABC");
check('formatValue(3.14159) is "3.14"', () => formatValue(3.14159) === "3.14");
check('formatValue(0) is "0.00"', () => formatValue(0) === "0.00");
check("shout(null) is (nothing)", () => shout(null) === "(nothing)");
check('shout("hi") is "HI"', () => shout("hi") === "HI");
check("move(fish) is swims", () => move(fish) === "swims");
check("move(bird) is flies", () => move(bird) === "flies");
check('greet("Asha") is "Hello, Asha!"', () => greet("Asha") === "Hello, Asha!");
check("greet() is Hello, stranger!", () => greet() === "Hello, stranger!");
check('greet("") is Hello, stranger!', () => greet("") === "Hello, stranger!");
console.log(`${passed}/${total} checks passed`);
