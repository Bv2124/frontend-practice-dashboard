// Fix the TODOs, press Run (all lines PASS) and Check types (no errors).
// Do not edit the CHECKS block at the bottom.

// TODO 1: Address is a type alias. Add city and country, both string:
//   type Address = { city: string; country: string };
type Address = {};

// TODO 2: describe a User. Members: id: number, name: string,
//   email?: string (optional), readonly createdAt: string, address: Address
interface User {}

// TODO 3: an Admin is a User plus level: number. Use `extends User`.
interface Admin {}

// TODO 4: this object must match User. The address is a nested OBJECT, not a string.
const asha: User = {
  id: 1,
  name: "Asha",
  email: "asha@example.com",
  createdAt: "2025-01-01",
  address: "Pune",
};

function describeUser(user: User): string {
  return `${user.name} (${user.email ?? "no email"}) from ${user.address.city}`;
}

const root: Admin = { ...asha, level: 9 };

// =============================================================
// CHECKS (do not edit below this line)
// =============================================================
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;

let passed = 0;
let total = 0;
function check(name: string, ok: boolean): void {
  total += 1;
  if (ok) passed += 1;
  console.log(`${ok ? "PASS" : "FAIL"} ${total}. ${name}`);
}

// compile-time checks: the starter fails to compile until the types are right
type _1 = Expect<Equal<keyof User, "id" | "name" | "email" | "createdAt" | "address">>;
type _2 = Expect<Equal<User["email"], string | undefined>>;
type _3 = Expect<Equal<Pick<User, "createdAt">, { readonly createdAt: string }>>;
type _4 = Expect<Equal<Address, { city: string; country: string }>>;
type _5 = Expect<Equal<User["address"], Address>>;
type _6 = Expect<Equal<Admin["level"], number>>;
type _7 = Expect<Admin extends User ? true : false>;

// never called: it only exists so tsc proves bad objects are rejected
function typeOnly(): void {
  // @ts-expect-error: createdAt is readonly
  asha.createdAt = "2025-01-01";
  // @ts-expect-error: address.country is missing
  const a: User = { id: 1, name: "A", createdAt: "x", address: { city: "Pune" } };
  // @ts-expect-error: id must be a number
  const b: User = { id: "1", name: "B", createdAt: "x", address: { city: "Pune", country: "IN" } };
  // @ts-expect-error: level is required on an Admin
  const c: Admin = { ...asha };
}

// runtime checks
check("asha has the nested address", typeof asha.address === "object" && asha.address.city === "Pune");
check("email is optional: a user without one is fine", describeUser({ ...asha, email: undefined }) === "Asha (no email) from Pune");
check("describeUser(asha) is \"Asha (asha@example.com) from Pune\"", describeUser(asha) === "Asha (asha@example.com) from Pune");
check("root is an Admin with level 9 and the user fields", root.level === 9 && root.name === "Asha");
console.log(`${passed}/${total} checks passed`);
