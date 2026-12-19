/**
 * WHAT:  Derive new types from one `User` interface with Partial, Pick, Omit and Record.
 * WHY:   Interviewers ask this to see if you reuse types (DRY) instead of copy-pasting
 *        interfaces, and whether you know the built-in utility types by heart.
 * HOW:
 *   1. Keep ONE source of truth: the `User` interface.
 *   2. Pick / Omit choose which fields a new type keeps.
 *   3. Partial makes fields optional; combine it with Omit for a safe patch.
 *   4. Record over a literal union forces a value for every key.
 * EDGE CASES: patch must not change id; create input has no id; every role must have a count.
 */

interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "member";
}

// STEP 1: a patch = any subset of the fields, but never the id.
// Analogy: a "what changed" sticky note that has no box for the id.
type UserPatch = Partial<Omit<User, "id">>;

// STEP 2: a preview keeps only two fields (for lists, dropdowns, tooltips).
type UserPreview = Pick<User, "id" | "name">;

// STEP 3: the input for "create user". The server invents the id.
type NewUser = Omit<User, "id">;

// STEP 4: Record over a union of literals = a checklist with one entry per role.
// INTERVIEW TIP: if someone adds "guest" to User["role"], this type forces every
// place that builds a RoleCounts to be updated. The compiler finds them for you.
type RoleCounts = Record<User["role"], number>;

function updateUser(user: User, patch: UserPatch): User {
  // Spread creates a NEW object, so we never mutate the original user.
  return { ...user, ...patch };
}

function toPreview(user: User): UserPreview {
  // COMMON MISTAKE: `return user` also compiles (extra fields are fine for a variable),
  // but at runtime you would leak the email into the preview. Build the object explicitly.
  return { id: user.id, name: user.name };
}

function createUser(input: NewUser, id: number): User {
  return { id, ...input };
}

function countByRole(users: User[]): RoleCounts {
  // STEP 5: start with every role at 0 so the object satisfies Record from the beginning.
  const counts: RoleCounts = { admin: 0, member: 0 };
  for (const user of users) {
    counts[user.role] += 1;
  }
  return counts;
}

const asha: User = { id: 1, name: "Asha", email: "asha@example.com", role: "admin" };
const ben: User = { id: 2, name: "Ben", email: "ben@example.com", role: "member" };

console.log("1. updated:", updateUser(asha, { name: "Asha K" }));
console.log("2. preview:", toPreview(ben));
console.log("3. created:", createUser({ name: "Cara", email: "cara@example.com", role: "member" }, 3));
console.log("4. counts:", countByRole([asha, ben, ben]));

// STEP 6: these lines MUST be compile errors. `@ts-expect-error` makes tsc fail if they are not.
// @ts-expect-error id is not part of UserPatch
updateUser(asha, { id: 99 });
// @ts-expect-error email and role are missing from NewUser
createUser({ name: "Zed" }, 5);
// @ts-expect-error member is missing from RoleCounts
const bad: RoleCounts = { admin: 1 };
console.log("5. bad is only here so TypeScript checks it:", typeof bad);

export {};
