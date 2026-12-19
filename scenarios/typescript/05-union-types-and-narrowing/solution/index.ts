/**
 * WHAT:  Four functions that take a union type and narrow it safely.
 * WHY:   Interviewers use this to check you understand how TypeScript reasons about
 *        control flow, and that you reach for narrowing instead of `any` or `as`.
 * HOW:
 *   1. Type the parameter as a union (the honest type).
 *   2. Use typeof / Array.isArray / instanceof / in to prove which member it is.
 *   3. Return early, so the rest of the function sees a smaller union.
 * EDGE CASES: null and undefined, number 0, empty array, number vs Date.
 */

interface Fish {
  swim: () => string;
}
interface Bird {
  fly: () => string;
}

// STEP 1: typeof narrows primitives.
// Analogy: opening the sealed parcel. Once you see it is a string, string methods are safe.
function formatId(id: string | number): string {
  if (typeof id === "string") {
    // id is `string` here.
    return id.trim().toUpperCase();
  }
  // id is `number` here: TypeScript removed `string` after the early return.
  return String(id).padStart(4, "0");
}

// STEP 2: handle null/undefined first, then Array.isArray, then the string is what remains.
function describe(value: string | string[] | null | undefined): string {
  // COMMON MISTAKE: `if (!value)` would also treat "" as "nothing". Use == null for null/undefined only.
  if (value == null) {
    return "nothing";
  }
  if (Array.isArray(value)) {
    return `list of ${value.length}`;
  }
  // Only `string` is left.
  return `text: ${value}`;
}

// STEP 3: instanceof narrows class instances such as Date.
function formatWhen(when: Date | number | string): string {
  if (when instanceof Date) {
    return when.toISOString();
  }
  if (typeof when === "number") {
    return new Date(when).toISOString();
  }
  return when;
}

// STEP 4: the `in` operator narrows objects by checking for a property.
// INTERVIEW TIP: for your own types, a shared `kind` field (discriminated union) is cleaner than `in`.
function move(pet: Fish | Bird): string {
  if ("swim" in pet) {
    return pet.swim();
  }
  return pet.fly();
}

const fish: Fish = { swim: () => "swims" };
const bird: Bird = { fly: () => "flies" };

console.log("1. formatId:", formatId("  ab12 "), formatId(7));
console.log("2. describe:", describe(null), "|", describe("hi"), "|", describe(["a", "b"]));
console.log("3. formatWhen:", formatWhen(0), "|", formatWhen(new Date(86_400_000)), "|", formatWhen("later"));
console.log("4. move:", move(fish), "|", move(bird));

// Before narrowing, only members common to ALL union types are allowed:
function shout(id: string | number): string {
  // return id.toUpperCase(); // <- error: toUpperCase does not exist on number
  return id.toString(); // toString exists on both string and number, so this is allowed
}
console.log("5. shout:", shout(42));

export {};
