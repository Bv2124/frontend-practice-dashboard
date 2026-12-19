// ----- Part 1: as const -----
// TODO 1: add `as const` so this becomes readonly ["home", "about", "contact"].
const ROUTES = ["home", "about", "contact"];

// TODO 2: derive the union from the array:  (typeof ROUTES)[number]
type Route = string;

// TODO 3: make this a type guard (`value is Route`) that checks the array at runtime.
function isRoute(value: string): boolean {
  return false;
}

// ----- Part 2: satisfies -----
type Colour = string | [number, number, number];
type PaletteKey = "red" | "green" | "blue";

// TODO 4: use `satisfies Record<PaletteKey, Colour>` instead of a type annotation.
// With the annotation below every value is the wide `Colour` union, so the lines
// that call string / array methods would not compile.
const palette: Record<PaletteKey, Colour> = {
  red: [255, 0, 0],
  green: "#00ff00",
  blue: [0, 0, 255],
};

// ----- Part 3: combine -----
// TODO 5: use `as const satisfies { theme: string; pageSize: number }` so `theme` stays "dark".
const SETTINGS = { theme: "dark", pageSize: 20 };

console.log("1. routes:", ROUTES);
console.log("2. isRoute:", isRoute("home"), isRoute("nope"));
console.log("3. green upper-cased:", (palette.green as string).toUpperCase());
console.log("4. red doubled:", (palette.red as number[]).map((n) => n * 2));
console.log("5. settings:", SETTINGS);

export {};
