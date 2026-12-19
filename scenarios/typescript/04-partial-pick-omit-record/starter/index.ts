interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "member";
}

// TODO 1: UserPatch = every field optional, but the id must NOT be allowed.
// Hint: Partial<Omit<User, "id">>
type UserPatch = any;

// TODO 2: UserPreview = only id and name. Hint: Pick<User, ...>
type UserPreview = any;

// TODO 3: NewUser = a User without the id. Hint: Omit<User, ...>
type NewUser = any;

// TODO 4: RoleCounts = one number for every role. Hint: Record<User["role"], number>
type RoleCounts = any;

function updateUser(user: User, patch: UserPatch): User {
  return { ...user, ...patch };
}

function toPreview(user: User): UserPreview {
  // TODO 5: return only the two preview fields (not the whole user).
  return user;
}

function createUser(input: NewUser, id: number): User {
  return { id, ...input };
}

function countByRole(users: User[]): RoleCounts {
  // TODO 6: count users per role. Start from { admin: 0, member: 0 }.
  return {};
}

const asha: User = { id: 1, name: "Asha", email: "asha@example.com", role: "admin" };
const ben: User = { id: 2, name: "Ben", email: "ben@example.com", role: "member" };

console.log("1. updated:", updateUser(asha, { name: "Asha K" }));
console.log("2. preview:", toPreview(ben));
console.log("3. created:", createUser({ name: "Cara", email: "cara@example.com", role: "member" }, 3));
console.log("4. counts:", countByRole([asha, ben, ben]));

// TODO 7: once your types are right, these three lines must be compile errors.
// Add `// @ts-expect-error` above each one. If a line is NOT an error, tsc will tell you.
// updateUser(asha, { id: 99 });
// createUser({ name: "Zed" }, 5);
// const bad: RoleCounts = { admin: 1 };

export {};
