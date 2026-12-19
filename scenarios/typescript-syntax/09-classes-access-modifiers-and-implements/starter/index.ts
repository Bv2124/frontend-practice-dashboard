// Fix the TODOs, press Run (all lines PASS) and Check types (no errors).
// Do not edit the CHECKS block at the bottom.

interface Describable {
  describe(): string;
}

class Counter {
  // TODO 1: nobody outside the class should read or change the count: `private count = 0;`
  count = 0;
  // TODO 2: the label is set once and never changed: `readonly label: string;`
  label: string;

  constructor(label: string) {
    this.label = label;
  }

  increment(): number {
    this.count += 1;
    return this.count;
  }

  getCount(): number {
    return this.count;
  }
}

// TODO 3: promise the compiler this class fulfils the interface:
//   class Person implements Describable { ... }
class Person {
  // TODO 4: replace these two fields and the constructor body with parameter properties:
  //   constructor(public readonly name: string, private age: number) {}
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  describe(): string {
    return `${this.name} (${this.age})`;
  }

  isAdult(): boolean {
    return this.age >= 18;
  }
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

import { readFileSync } from "node:fs";

// compile-time checks: keyof lists only the PUBLIC members
type _1 = Expect<Equal<keyof Counter, "label" | "increment" | "getCount">>;
type _2 = Expect<Equal<keyof Person, "name" | "describe" | "isAdult">>;
type _3 = Expect<Equal<Pick<Counter, "label">, { readonly label: string }>>;
type _4 = Expect<Equal<Pick<Person, "name">, { readonly name: string }>>;

// @ts-expect-error: Describable needs describe(), so this class is incomplete
class Broken implements Describable {}

// never called: it only exists so tsc proves the modifiers work
function typeOnly(counter: Counter, person: Person): void {
  // @ts-expect-error: count is private
  counter.count;
  // @ts-expect-error: label is readonly
  counter.label = "x";
  // @ts-expect-error: age is private
  person.age;
  // @ts-expect-error: name is readonly
  person.name = "x";
}

// runtime checks
const counter = new Counter("clicks");
counter.increment();
check("increment() twice gives 2", () => counter.increment() === 2 && counter.getCount() === 2);
check('label is "clicks"', () => counter.label === "clicks");
const person = new Person("Asha", 30);
check('describe() is "Asha (30)"', () => person.describe() === "Asha (30)");
check("isAdult() is true for 30 and false for 12", () => person.isAdult() && !new Person("Kid", 12).isAdult());
// `implements` is erased when compiled, so read this file's own source to see it
const source = readFileSync(process.argv[1], "utf8");
check("Person implements Describable (written at the start of a line)", () => /^class\s+Person\s+implements\s+Describable\b/m.test(source));
console.log(`${passed}/${total} checks passed`);
