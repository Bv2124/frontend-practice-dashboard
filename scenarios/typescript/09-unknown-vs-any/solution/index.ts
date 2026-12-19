/**
 * WHAT:  A safe JSON parser built on `unknown`, a type guard, and safe error handling.
 * WHY:   Interviewers ask "unknown vs any" to see if you treat outside data as untrusted
 *        and know how to turn it into a typed value without a blind cast.
 * HOW:
 *   1. parseJson returns `unknown` (never `any`) and never throws.
 *   2. isUser is a type guard (`value is User`) that checks the real shape.
 *   3. loadUser combines both and throws a clear error for bad data.
 *   4. errorMessage narrows `unknown` errors from catch blocks.
 * EDGE CASES: invalid JSON, null, arrays, wrong field types, thrown non-Error values.
 */

interface User {
  id: number;
  name: string;
  tags: string[];
}

// STEP 1: JSON.parse returns `any`. Returning it as `unknown` forces callers to check.
// Analogy: a sealed box that you must open before you use what is inside.
function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

// STEP 2: a type guard. `value is User` tells TypeScript: "if I return true, it is a User".
// INTERVIEW TIP: the guard is a promise YOU make. Check every field you rely on.
function isUser(value: unknown): value is User {
  // COMMON MISTAKE: typeof null === "object", so check for null explicitly.
  if (typeof value !== "object" || value === null) {
    return false;
  }
  // `in` narrows `value` so we can read the properties as unknown.
  if (!("id" in value) || !("name" in value) || !("tags" in value)) {
    return false;
  }
  return (
    typeof value.id === "number" &&
    typeof value.name === "string" &&
    Array.isArray(value.tags) &&
    value.tags.every((tag) => typeof tag === "string")
  );
}

// STEP 3: validate, then trust. No `as User` anywhere.
function loadUser(text: string): User {
  const data = parseJson(text);
  if (!isUser(data)) {
    throw new Error("Invalid user");
  }
  // Inside here `data` is a User, thanks to the guard.
  return data;
}

// STEP 4: with `strict`, a caught value is `unknown`. Narrow it before using it.
function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

console.log("1. valid json:", parseJson('{"id":1}'));
console.log("2. invalid json:", parseJson("{bad"));
console.log("3. isUser:", isUser({ id: 1, name: "Asha", tags: [] }), isUser({ id: 1 }));

try {
  console.log("4. loadUser ok:", loadUser('{"id":1,"name":"Asha","tags":["a"]}'));
  console.log("4. loadUser bad:", loadUser('{"id":"x"}'));
} catch (err) {
  console.log("4. caught:", errorMessage(err));
}

console.log("5. errorMessage:", errorMessage(new Error("boom")), "|", errorMessage("text"), "|", errorMessage(404));

// STEP 5: the difference in one picture.
function unsafeLength(input: any): number {
  return input.length; // compiles for ANY value, even a number
}
function safeLength(input: unknown): number {
  // return input.length; // <- compile error: 'input' is of type 'unknown'
  if (typeof input === "string" || Array.isArray(input)) {
    return input.length;
  }
  return 0;
}
console.log("6. any on a number:", unsafeLength(42)); // undefined: silent bug
console.log("7. unknown on a number:", safeLength(42)); // 0: handled on purpose

export {};
