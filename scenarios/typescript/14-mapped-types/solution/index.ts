/**
 * WHAT:  Hand-written mapped types (MyPartial, Mutable, Nullable, Getters, PickByType)
 *        plus a runtime `toGetters` function that matches the Getters type.
 * WHY:   Interviewers ask "how is Partial implemented?" and "how do you generate getX
 *        names from keys?". It shows you understand keyof, modifiers and key remapping.
 * HOW:
 *   1. Loop over keys with `[K in keyof T]`.
 *   2. Change the value type, or add / remove `readonly` and `?`.
 *   3. Rename or drop keys with an `as` clause.
 *   4. Build the real object at runtime with Object.entries.
 * EDGE CASES: optional keys (note?), readonly keys (id), non-string keys, filtering by value type.
 */

interface Product {
  readonly id: number;
  title: string;
  price: number;
  note?: string;
}

// STEP 1: the core pattern. `?` adds the optional modifier to every property.
// Analogy: a stamping machine that stamps "optional" on every item on the line.
type MyPartial<T> = { [K in keyof T]?: T[K] };

// STEP 2: the minus sign REMOVES modifiers. -readonly drops readonly, -? makes keys required.
type Mutable<T> = { -readonly [K in keyof T]-?: T[K] };

// STEP 3: change the value type. Because we map over `keyof T` directly, the original
// readonly and optional modifiers are preserved ("homomorphic" mapped type).
type Nullable<T> = { [K in keyof T]: T[K] | null };

// STEP 4: key remapping with `as`. Capitalize turns "title" into "Title".
// COMMON MISTAKE: `K & string` is needed because keys may also be number or symbol,
// and a template literal only accepts string-like types.
type Getters<T> = { [K in keyof T as `get${Capitalize<K & string>}`]-?: () => T[K] };

// STEP 5: filter keys by value type. Remapping a key to `never` removes it.
// INTERVIEW TIP: this "as + conditional" trick is how you write Pick-by-value types.
type PickByType<T, V> = { [K in keyof T as T[K] extends V ? K : never]: T[K] };

// STEP 6: types vanish at runtime, so we build the real functions with Object.entries.
function toGetters<T extends object>(obj: T): Getters<T> {
  const result: Record<string, () => unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    const name = `get${key.charAt(0).toUpperCase()}${key.slice(1)}`;
    result[name] = () => value;
  }
  // The compiler cannot see that the loop builds exactly Getters<T>, so one assertion is
  // needed here. Keep such casts small and inside the helper, never in callers.
  return result as Getters<T>;
}

const draft: MyPartial<Product> = { title: "Mug" };
const editable: Mutable<Product> = { id: 1, title: "Mug", price: 9, note: "blue" };
editable.id = 2; // allowed: readonly was removed
const maybe: Nullable<Product> = { id: 1, title: null, price: 9, note: null };
const numbers: PickByType<Product, number> = { id: 1, price: 9 };
const product: Product = { id: 7, title: "Lamp", price: 30 };
const getters = toGetters(product);

console.log("1. partial:", draft);
console.log("2. mutable id changed:", editable.id);
console.log("3. nullable:", maybe);
console.log("4. only numbers:", numbers);
console.log("5. getters:", Object.keys(getters), getters.getTitle(), getters.getPrice());

// STEP 7: type-level checks. Each line must be a compile error.
function compileTimeChecks(product: Product): void {
  // @ts-expect-error readonly id cannot be reassigned on the original type
  product.id = 9;
  // @ts-expect-error note is not a number property, so PickByType dropped it
  const n: PickByType<Product, number> = { id: 1, price: 2, note: "x" };
  // @ts-expect-error there is no getter for a key that does not exist
  getters.getColour();
  void n;
}
void compileTimeChecks;

export {};
