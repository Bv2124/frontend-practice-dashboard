// Fix the TODOs, press Run (all lines PASS) and Check types (no errors).
// Do not edit the CHECKS block at the bottom, or types.ts.

// TODO 1: split this into two lines. A value uses a normal import, a type uses `import type`:
//   import { APP_NAME } from "./types";
//   import type { User } from "./types";
import { APP_NAME, User } from "./types";

// TODO 2: add `as const` after the array so it becomes a readonly tuple of literals.
export const ROLES = ["admin", "editor", "viewer"];
// TODO 3: derive the union from the array instead of retyping it: `(typeof ROLES)[number]`
export type Role = string;

// TODO 4: fill in the string enum: `Active = "ACTIVE"` and `Inactive = "INACTIVE"`
export enum Status {}

// TODO 5: a union of literals is the lighter alternative: `"low" | "medium" | "high"`
export type Priority = string;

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
