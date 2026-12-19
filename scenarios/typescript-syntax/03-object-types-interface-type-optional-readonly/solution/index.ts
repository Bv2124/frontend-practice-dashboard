/**
 * WHAT:  Object types for a User: a type alias, an interface with optional and
 *        readonly members, a nested object and an extended interface.
 * WHY:   Interviewers ask "interface or type?" and whether you can model real
 *        data shapes, including optional and read-only fields.
 * HOW:
 *   1. List members as `name: Type` inside braces.
 *   2. `?` makes a member optional; `readonly` forbids reassignment.
 *   3. Use another named type for a nested object.
 *   4. `extends` reuses an interface and adds members.
 * EDGE CASES: optional members can be undefined; extra properties in a literal are errors.
 */

// STEP 1: a type alias for the nested object.
// INTERVIEW TIP: say "type aliases can name anything; interfaces describe object shapes".
type Address = { city: string; country: string };

// STEP 2: the interface. `?` = optional, `readonly` = cannot be reassigned.
// Analogy: a form template with optional boxes and a box written in permanent ink.
interface User {
  id: number;
  name: string;
  email?: string;
  readonly createdAt: string;
  address: Address;
}

// STEP 3: extend the interface: Admin has every User member plus level.
interface Admin extends User {
  level: number;
}

// STEP 4: the object must match the type. The address is a nested object.
// COMMON MISTAKE: `address: "Pune"` compiles in plain JS but not against Address.
const asha: User = {
  id: 1,
  name: "Asha",
  email: "asha@example.com",
  createdAt: "2025-01-01",
  address: { city: "Pune", country: "IN" },
};

function describeUser(user: User): string {
  // `email` is string | undefined, so give it a fallback.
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
