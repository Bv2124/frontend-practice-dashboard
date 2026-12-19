/**
 * WHAT:  Four kinds of type guards: a union-member guard, a generic `isDefined` for
 *        filter, an `unknown` shape guard, and an assertion function.
 * WHY:   Interviewers ask this to see if you can make TypeScript trust a runtime check,
 *        and whether you know the danger: the compiler believes your predicate.
 * HOW:
 *   1. Return a type predicate (`x is T`) instead of boolean.
 *   2. Put the real runtime check in the body.
 *   3. Use `asserts x is T` when failing fast with a throw reads better than an if.
 * EDGE CASES: null, undefined, zero (a valid number), objects with the wrong field types.
 */

interface Circle {
  kind: "circle";
  radius: number;
}
interface Square {
  kind: "square";
  side: number;
}
type Shape = Circle | Square;

interface ApiError {
  code: number;
  message: string;
}

// STEP 1: a predicate. `shape is Circle` is the promise: "true means this is a Circle".
// Analogy: a security guard announcing "VIP coming through" to everyone in the room.
function isCircle(shape: Shape): shape is Circle {
  return shape.kind === "circle";
}

// STEP 2: a generic guard so `filter` can narrow the array type.
// COMMON MISTAKE: `.filter(x => x != null)` leaves (number | null | undefined)[] in many versions
// and `.filter(Boolean)` also drops 0 and "". A guard fixes both problems.
function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

// STEP 3: a guard for outside data. Start from `unknown` and check every field.
// INTERVIEW TIP: the compiler trusts this body. A sloppy check makes the type lie silently.
function isApiError(value: unknown): value is ApiError {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const candidate = value as { code?: unknown; message?: unknown };
  return typeof candidate.code === "number" && typeof candidate.message === "string";
}

// STEP 4: an assertion function. It returns nothing, but after it returns normally the
// variable is narrowed for the rest of the scope. It throws otherwise.
function assertIsNumber(value: unknown): asserts value is number {
  if (typeof value !== "number") {
    throw new TypeError("Expected a number");
  }
}

function area(shape: Shape): number {
  // STEP 5: inside the `if` shape is a Circle, in the rest it is a Square (the leftover).
  if (isCircle(shape)) {
    return Math.round(Math.PI * shape.radius ** 2);
  }
  return shape.side ** 2;
}

function describeError(err: unknown): string {
  // STEP 6: chain guards from most to least specific; `err` narrows differently in each branch.
  if (err instanceof Error) {
    return `${err.name}: ${err.message}`;
  }
  if (isApiError(err)) {
    return `API ${err.code}: ${err.message}`;
  }
  return "Unknown error";
}

function double(value: unknown): number {
  assertIsNumber(value);
  // STEP 7: no cast needed. `value` is a number from here on.
  return value * 2;
}

const circle: Circle = { kind: "circle", radius: 2 };
const square: Square = { kind: "square", side: 3 };
const mixed = [1, null, 2, undefined];
// `numbers` is number[], not (number | null | undefined)[]
const numbers = mixed.filter(isDefined);

console.log("1. area:", area(circle), area(square));
console.log("2. filter:", numbers);
console.log("3. describe:", describeError(new Error("x")), "|", describeError({ code: 404, message: "Not found" }), "|", describeError(42));
console.log("4. double:", double(21));
try {
  double("x");
} catch (err) {
  console.log("5. double('x') threw:", err instanceof Error ? err.message : String(err));
}

// COMMON MISTAKE: a guard that only checks `typeof value === "object"` would accept {}.
console.log("6. sloppy input rejected:", isApiError({}), isApiError(null), isApiError({ code: "404", message: "x" }));

export {};
