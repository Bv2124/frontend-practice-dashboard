/**
 * WHAT:  `as const` (keep literal types) and `satisfies` (check without widening).
 * WHY:   These two features replace many `as` casts and duplicated lists. Interviewers
 *        ask them to see how current your TypeScript is (`satisfies` is from TS 4.9).
 * HOW:
 *   1. `as const` turns arrays into readonly tuples of literals.
 *   2. `(typeof ARR)[number]` derives a union type from that array.
 *   3. `satisfies T` validates against T but keeps the value's own narrower type.
 * EDGE CASES: typos in keys, missing keys, readonly arrays, `as const` not freezing at runtime.
 */

// ----- Part 1: as const -----

// STEP 1: without `as const` this is string[]. With it: readonly ["home", "about", "contact"].
// Analogy: laminating the list. The exact words are now part of its type.
const ROUTES = ["home", "about", "contact"] as const;

// STEP 2: derive the union from the value. One list, used at runtime AND as a type.
type Route = (typeof ROUTES)[number];

// STEP 3: a type guard that uses the same list at runtime.
// COMMON MISTAKE: ROUTES.includes(value) fails to compile for a plain string because the
// tuple only accepts the three literals. Widen the view of the array for the check.
function isRoute(value: string): value is Route {
  return (ROUTES as readonly string[]).includes(value);
}

// ----- Part 2: satisfies -----
type Colour = string | [number, number, number];
type PaletteKey = "red" | "green" | "blue";

// STEP 4: `satisfies` CHECKS the object against Record<PaletteKey, Colour>
// (typos and missing keys are errors) but KEEPS each property's real type.
// Analogy: a proofreader ticks the checklist and hands your original back untouched.
const palette = {
  red: [255, 0, 0],
  green: "#00ff00",
  blue: [0, 0, 255],
} satisfies Record<PaletteKey, Colour>;

// With a type annotation these two lines would not compile: both values would be `Colour`.
const greenUpper = palette.green.toUpperCase(); // palette.green is a string
const redDoubled = palette.red.map((n) => n * 2); // palette.red is a number tuple

// INTERVIEW TIP: explain the trade-off. An annotation widens to the declared type,
// `satisfies` validates but keeps the narrow type.
const annotated: Record<PaletteKey, Colour> = { red: [1, 2, 3], green: "#0f0", blue: "#00f" };
// annotated.green.toUpperCase(); // <- error: `toUpperCase` does not exist on a tuple

// ----- Part 3: combine -----

// STEP 5: literal types preserved (as const) AND shape checked (satisfies).
const SETTINGS = { theme: "dark", pageSize: 20 } as const satisfies { theme: string; pageSize: number };
// SETTINGS.theme has the type "dark", not string.
const theme: "dark" = SETTINGS.theme;

console.log("1. routes:", ROUTES);
console.log("2. isRoute:", isRoute("home"), isRoute("nope"));
console.log("3. green upper-cased:", greenUpper);
console.log("4. red doubled:", redDoubled);
console.log("5. settings:", SETTINGS, theme);
console.log("6. annotated:", annotated.green);

// STEP 6: the checks must fail to compile.
function compileTimeChecks(): void {
  // @ts-expect-error "gren" is a typo: satisfies still rejects unknown keys
  const bad = { red: "#f00", gren: "#0f0", blue: "#00f" } satisfies Record<PaletteKey, Colour>;
  // @ts-expect-error as const made the tuple readonly: no push
  ROUTES.push("blog");
  // @ts-expect-error "blog" is not a Route
  const r: Route = "blog";
  void [bad, r];
}
void compileTimeChecks;

export {};
