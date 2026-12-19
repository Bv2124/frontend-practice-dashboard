/**
 * WHAT:  Four functions that narrow a union with typeof, equality, `in` and truthiness.
 * WHY:   "How do you safely use a union?" is a classic TypeScript interview question.
 * HOW:
 *   1. Put a runtime check in an `if`.
 *   2. Inside the block TypeScript knows the narrower type.
 *   3. After an early `return`, the rest of the function sees the remaining type.
 * EDGE CASES: 0 and "" are falsy; typeof null is "object"; a function that throws.
 */

// STEP 1: typeof narrows primitives. Inside the `if`, v is a string.
// COMMON MISTAKE: `if (v)` here would treat the number 0 as "no value".
function formatValue(v: string | number): string {
  if (typeof v === "string") {
    return v.toUpperCase();
  }
  // After the early return, v can only be a number.
  return v.toFixed(2);
}

// STEP 2: equality narrows null away. Below the `if`, text is a plain string.
// INTERVIEW TIP: say "an early return narrows the rest of the function".
function shout(text: string | null): string {
  if (text === null) {
    return "(nothing)";
  }
  return text.toUpperCase();
}

// STEP 3: `in` narrows an object union by a property name.
type Fish = { swim: () => string };
type Bird = { fly: () => string };
function move(pet: Fish | Bird): string {
  if ("swim" in pet) {
    return pet.swim();
  }
  return pet.fly();
}

// STEP 4: truthiness removes undefined and "". Good for a name, wrong for a number.
// Analogy: opening a parcel and looking inside before you use what is in it.
function greet(name?: string): string {
  if (name) {
    return `Hello, ${name.trim()}!`;
  }
  return "Hello, stranger!";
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
