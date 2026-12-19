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

// TODO 1: change the return type to the predicate `shape is Circle`.
function isCircle(shape: Shape): boolean {
  return shape.kind === "circle";
}

// TODO 2: make it generic: isDefined<T>(value: T | null | undefined): value is T
function isDefined(value: any): boolean {
  return value !== null && value !== undefined;
}

// TODO 3: use the predicate `value is ApiError`. Check: non-null object, numeric code, string message.
function isApiError(value: unknown): boolean {
  return false;
}

// TODO 4: change the return type to `asserts value is number` and throw
// new TypeError("Expected a number") when typeof value is not "number".
function assertIsNumber(value: unknown): void {
  // TODO: throw here for non-numbers
}

function area(shape: Shape): number {
  // TODO 5: use isCircle(shape) in an `if`. In the other branch TypeScript knows it is a Square.
  if (shape.kind === "circle") {
    return Math.round(Math.PI * shape.radius ** 2);
  }
  return (shape as Square).side ** 2;
}

function describeError(err: unknown): string {
  // TODO 6: Error instance -> `Error: <message>`, ApiError -> `API <code>: <message>`, else "Unknown error".
  return "Unknown error";
}

function double(value: unknown): number {
  assertIsNumber(value);
  // TODO 7: after the assertion, `value` is a number, so `value * 2` compiles without a cast.
  return (value as number) * 2;
}

console.log("1. area:", area({ kind: "circle", radius: 2 }), area({ kind: "square", side: 3 }));
console.log("2. filter:", [1, null, 2, undefined].filter(isDefined));
console.log("3. describe:", describeError(new Error("x")), "|", describeError({ code: 404, message: "Not found" }), "|", describeError(42));
console.log("4. double:", double(21));
try {
  double("x");
} catch (err) {
  console.log("5. double('x') threw:", err instanceof Error ? err.message : String(err));
}

export {};
