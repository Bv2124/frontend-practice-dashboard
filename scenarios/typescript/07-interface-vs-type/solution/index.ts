/**
 * WHAT:  Seven declarations that show what `interface` can do, what `type` can do,
 *        and where they overlap.
 * WHY:   "interface vs type" is a classic opener. The best answer lists concrete
 *        capabilities (merging, unions, tuples) instead of "it is just preference".
 * HOW:
 *   1. interface: extends, declaration merging, implements.
 *   2. type: unions, tuples, aliases, intersections.
 *   3. Comment WHY each keyword was chosen.
 * EDGE CASES: duplicate `type` names are an error; `&` with conflicting props gives never.
 */

// STEP 1: object shape that is extended. `interface ... extends` is the idiomatic way.
interface Animal {
  name: string;
}
interface Dog extends Animal {
  bark(): string;
}

// STEP 2: declaration merging. Declaring an interface twice MERGES the two into one.
// Analogy: pinning a second page on the same notice-board contract.
// INTERVIEW TIP: this is how libraries let you augment `Window`, Express `Request`, etc.
interface AppConfig {
  apiUrl: string;
}
interface AppConfig {
  debug: boolean;
}
// COMMON MISTAKE: `type AppConfig = ...` twice is a "Duplicate identifier" error.

// STEP 3: a union of literals can only be written with `type`.
type Status = "idle" | "loading" | "done";

// STEP 4: a union of object types: also only possible with `type`.
type Result<T> = { ok: true; data: T } | { ok: false; error: string };

// STEP 5: a tuple is a fixed-length array type: `type` only.
type Point = [number, number];

// STEP 6: a contract for a class. Interfaces are the convention for `implements`.
interface Loggable {
  log(message: string): void;
}

class Logger implements Loggable {
  log(message: string): void {
    console.log("   [log]", message);
  }
}

// STEP 7: an intersection combines two types with `&`.
// COMMON MISTAKE: if both sides have the same key with different types, it becomes `never`
// and you only notice when you try to assign a value. `interface extends` would error immediately.
interface User {
  id: number;
  name: string;
}
type AdminUser = User & { permissions: string[] };

const rex: Dog = { name: "Rex", bark: () => "woof" };
const config: AppConfig = { apiUrl: "/api", debug: true }; // needs BOTH fields thanks to merging
const status: Status = "loading";
const ok: Result<number> = { ok: true, data: 42 };
const failed: Result<number> = { ok: false, error: "boom" };
const origin: Point = [0, 0];
const admin: AdminUser = { id: 1, name: "Asha", permissions: ["read", "write"] };
const logger: Loggable = new Logger();

console.log("1. dog:", rex.name, rex.bark());
console.log("2. config:", config);
console.log("3. status:", status);
console.log("4. results:", ok, failed);
console.log("5. point:", origin);
console.log("6. logger:");
logger.log("hello");
console.log("7. admin:", admin);

// The compiler enforces each choice. These must all be errors:
function compileTimeChecks(): void {
  // @ts-expect-error "paused" is not in the Status union
  const bad1: Status = "paused";
  // @ts-expect-error a Point needs exactly two numbers
  const bad2: Point = [1, 2, 3];
  // @ts-expect-error AppConfig merged: `debug` is now required too
  const bad3: AppConfig = { apiUrl: "/api" };
  void [bad1, bad2, bad3];
}
void compileTimeChecks;

export {};
