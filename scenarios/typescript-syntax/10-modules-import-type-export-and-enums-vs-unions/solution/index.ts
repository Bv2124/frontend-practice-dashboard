/**
 * WHAT:  Modules and value sets: `import` vs `import type`, `export`, `as const`,
 *        a string enum and a union of literals.
 * WHY:   Interviewers ask "enum or union?", "what does import type do?" and how to
 *        derive a type from a list so they never drift apart.
 * HOW:
 *   1. Import values normally and types with `import type`.
 *   2. Use `as const` and `(typeof LIST)[number]` to derive a union.
 *   3. Use an enum for a runtime object of names, a union when only the type matters.
 *   4. `export` everything other files may use.
 * EDGE CASES: raw strings are not assignable to a string enum; `const enum` breaks
 *             file-by-file compilers.
 */

// STEP 1: a value needs a normal import; a type uses `import type` and is erased.
// INTERVIEW TIP: say "import type cannot create a runtime cycle and shows intent".
import { APP_NAME } from "./types";
import type { User } from "./types";

// STEP 2: `as const` makes this a readonly tuple of literals.
// COMMON MISTAKE: forgetting it, so ROLES is just string[] and Role is string.
export const ROLES = ["admin", "editor", "viewer"] as const;
// STEP 3: derive the union from the list: one source of truth.
// Analogy: the sticky note is generated from the key rack, so they always match.
export type Role = (typeof ROLES)[number];

// STEP 4: a string enum is a real object at runtime.
export enum Status {
  Active = "ACTIVE",
  Inactive = "INACTIVE",
}

// STEP 5: a union of literals has no runtime code at all.
export type Priority = "low" | "medium" | "high";

export function statusLabel(status: Status): string {
  return status === Status.Active ? "Active account" : "Inactive account";
}

export function makeUser(id: number, name: string, role: Role = "viewer"): User {
  return { id, name, role };
}

export function appTitle(): string {
  return APP_NAME;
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

// compile-time checks: the starter fails to compile until the types are right
type _1 = Expect<Equal<typeof ROLES, readonly ["admin", "editor", "viewer"]>>;
type _2 = Expect<Equal<Role, "admin" | "editor" | "viewer">>;
type _3 = Expect<Equal<`${Status}`, "ACTIVE" | "INACTIVE">>;
type _4 = Expect<Equal<Priority, "low" | "medium" | "high">>;

// never called: it only exists so tsc proves wrong values are rejected
function typeOnly(): void {
  // @ts-expect-error: "owner" is not a Role
  const role: Role = "owner";
  // @ts-expect-error: "urgent" is not a Priority
  const priority: Priority = "urgent";
  // @ts-expect-error: a raw string is not a Status; use Status.Active
  statusLabel("ACTIVE");
  // @ts-expect-error: ROLES is a readonly tuple
  ROLES.push("owner");
}

// runtime checks
check("ROLES has 3 roles", () => ROLES.length === 3);
check('Status.Active is "ACTIVE"', () => String(Status.Active) === "ACTIVE");
check('statusLabel(Status.Active) is "Active account"', () => statusLabel(Status.Active) === "Active account");
check('statusLabel(Status.Inactive) is "Inactive account"', () => statusLabel(Status.Inactive) === "Inactive account");
check("makeUser(1, \"Asha\") has the viewer role", () => makeUser(1, "Asha").role === "viewer");
check("makeUser(2, \"Ben\", \"admin\") has the admin role", () => makeUser(2, "Ben", "admin").role === "admin");
check("appTitle() is Practice dashboard", () => appTitle() === "Practice dashboard");
// `import type` is erased when compiled, so read this file's own source to see it
const source = readFileSync(process.argv[1], "utf8");
check("User is imported with import type (own line)", () => /^import type \{ User \} from ["']\.\/types["'];?$/m.test(source));
check("APP_NAME is a normal import (own line)", () => /^import \{ APP_NAME \} from ["']\.\/types["'];?$/m.test(source));
console.log(`${passed}/${total} checks passed`);
