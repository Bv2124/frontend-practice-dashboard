// Part 1: a string enum (already done, so you can compare).
enum RoleEnum {
  Admin = "admin",
  Editor = "editor",
  Viewer = "viewer",
}

// Part 2: a union of literals.
// TODO 1: replace `string` with the union "admin" | "editor" | "viewer".
type RoleUnion = string;

function canEdit(role: RoleUnion): boolean {
  // TODO 2: true for "admin" and "editor", false for "viewer".
  return false;
}

// Part 3: an `as const` object plus a derived type.
// TODO 3: add `as const` to the object so the values stay literal types, not `string`.
const ROLE = {
  Admin: "admin",
  Editor: "editor",
  Viewer: "viewer",
};

// TODO 4: derive the type from the object:  typeof ROLE[keyof typeof ROLE]
type Role = string;

function allRoles(): Role[] {
  // TODO 5: return the values of ROLE (Object.values).
  return [];
}

// Part 4: a numeric enum, to see the reverse mapping.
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

// TODO 6: add a line here that tries to assign the plain string "admin" to a RoleEnum variable
// and put `// @ts-expect-error` above it (string enums are nominal).

export {};
