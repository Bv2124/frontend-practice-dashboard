/**
 * WHAT:  The same "role" concept modelled three ways: string enum, union of literals,
 *        and an `as const` object with a derived type. Plus a numeric enum for contrast.
 * WHY:   Interviewers ask whether you know that enums emit runtime code and that a
 *        union or `as const` object is usually the lighter, friendlier choice.
 * HOW:
 *   1. Union of literals: zero runtime cost, accepts plain strings.
 *   2. `as const` object: one source of truth, gives a runtime list AND a type.
 *   3. Enum: real runtime object, nominal typing, numeric ones add a reverse mapping.
 * EDGE CASES: reverse mapping on numeric enums, plain strings not assignable to string enums.
 */

// STEP 1: a string enum. It becomes a real JavaScript object after compilation.
enum RoleEnum {
  Admin = "admin",
  Editor = "editor",
  Viewer = "viewer",
}

// STEP 2: a union of literals. It exists only in the type system.
// Analogy: a list of allowed words on a form. Nothing to carry at runtime.
type RoleUnion = "admin" | "editor" | "viewer";

function canEdit(role: RoleUnion): boolean {
  // A switch over a union is checked by the compiler: try adding a new role.
  switch (role) {
    case "admin":
    case "editor":
      return true;
    case "viewer":
      return false;
  }
}

// STEP 3: `as const` freezes the object's TYPE so values stay literals ("admin", not string).
// COMMON MISTAKE: forgetting `as const` makes every value just `string`.
const ROLE = {
  Admin: "admin",
  Editor: "editor",
  Viewer: "viewer",
} as const;

// STEP 4: derive the union from the object: one source of truth.
// INTERVIEW TIP: read it aloud: "the values of ROLE, as a type".
type Role = (typeof ROLE)[keyof typeof ROLE];

function allRoles(): Role[] {
  // Unlike a plain union, the object lets us list the values at runtime (for a dropdown).
  return Object.values(ROLE);
}

// STEP 5: numeric enums add a reverse mapping, so the object has BOTH directions.
enum Level {
  Low,
  Medium,
  High,
}

console.log("1. enum value:", RoleEnum.Admin);
console.log("2. canEdit:", canEdit("admin"), canEdit("viewer"));
console.log("3. all roles:", allRoles());
console.log("4. numeric enum object:", Level);
console.log("5. reverse lookup Level[1]:", Level[1]);

// STEP 6: a derived Role is assignable from a plain string literal, a string enum is not.
const fromJson: Role = "editor"; // fine
console.log("6. plain string accepted by Role:", fromJson);

function compileTimeChecks(): void {
  // @ts-expect-error string enums are nominal: the plain string "admin" is not a RoleEnum
  const e: RoleEnum = "admin";
  // @ts-expect-error "owner" is not one of the three roles
  const r: Role = "owner";
  void [e, r];
}
void compileTimeChecks;

export {};
