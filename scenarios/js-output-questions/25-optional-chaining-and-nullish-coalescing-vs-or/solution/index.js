/**
 * WHAT:  Compares optional chaining (?.), nullish coalescing (??) and OR (||).
 * WHY:   Interviewers want to hear "nullish is not the same as falsy".
 * HOW:
 *   1. `?.` returns undefined when the left side is null or undefined.
 *   2. `??` picks the right side only for null or undefined.
 *   3. `||` picks the right side for ANY falsy value.
 * EDGE CASES: 0, "", false and NaN; short-circuited side effects.
 */

const user = { name: "Ada", profile: null, count: 0, label: "", active: false };

// STEP 1: optional chaining. No TypeError, just undefined.
// `profile` is null, so the chain stops and returns undefined.
console.log("1.", user.profile?.city);
// `address` does not exist (undefined), same result.
console.log("2.", user.address?.street);

// STEP 2: `||` versus `??` with a falsy but valid value.
// COMMON MISTAKE: `||` treats 0 as "missing" and returns 10.
console.log("3.", user.count || 10);
// INTERVIEW TIP: `??` keeps the real 0.
console.log("4.", user.count ?? 10);

// An empty string: `||` replaces it, `??` keeps it.
console.log("5.", user.label || "n/a");
// JSON.stringify makes the empty string visible in the output.
console.log("6.", JSON.stringify(user.label ?? "n/a"));

// STEP 3: booleans. `false` is a valid answer, not a missing one.
console.log("7.", user.active ?? true);

// STEP 4: `?.` also works on method calls and returns undefined if missing.
console.log("8.", user.greet?.());

// STEP 5: short-circuit. The part after `?.` is not evaluated at all.
let hits = 0;
const nothing = null;
nothing?.[hits++];
console.log("9. hits:", hits);

// STEP 6: NaN is falsy but NOT nullish.
// `||` replaces it (5), `??` keeps it (NaN).
console.log("10.", NaN ?? 5, NaN || 5);
