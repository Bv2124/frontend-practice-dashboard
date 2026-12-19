// TODO 1: make x and y readonly.
interface Point {
  x: number;
  y: number;
}

// TODO 2: change the parameter type to `readonly number[]` so the function cannot mutate it.
function sum(numbers: number[]): number {
  return numbers.reduce((total, n) => total + n, 0);
}

// TODO 3: take `readonly string[]` and return a NEW `readonly string[]` (do not push).
function addTag(tags: string[], tag: string): string[] {
  tags.push(tag);
  return tags;
}

interface Settings {
  theme: string;
  tags: string[];
  profile: { name: string; age: number };
}

// TODO 4: write DeepReadonly<T>: recurse into objects and arrays and make everything readonly.
// Hint: T extends (infer U)[] ? readonly DeepReadonly<U>[] : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T
type DeepReadonly<T> = T;

// TODO 5: take `readonly number[]` and return a sorted COPY (spread first, then sort).
function sortedCopy(items: number[]): number[] {
  return items.sort((a, b) => a - b);
}

const p: Point = { x: 1, y: 2 };
const original = ["a"];
const added = addTag(original, "b");
const shallow: Readonly<Settings> = { theme: "dark", tags: ["x"], profile: { name: "Asha", age: 30 } };
shallow.profile.age = 31; // Readonly is shallow, so this is allowed
const deep: DeepReadonly<Settings> = { theme: "dark", tags: ["x"], profile: { name: "Asha", age: 30 } };
const numbers = [3, 1, 2];
const sorted = sortedCopy(numbers);
const frozen = Object.freeze({ level: 1 });

console.log("1. point:", p);
console.log("2. sum:", sum([1, 2, 3]));
console.log("3. addTag:", added, "original:", original);
console.log("4. shallow age:", shallow.profile.age, "deep:", deep.profile.age);
console.log("5. sorted:", sorted, "original:", numbers);
try {
  (frozen as { level: number }).level = 2;
} catch {
  // in strict mode a frozen object throws; in sloppy mode it fails silently
}
console.log("6. frozen level:", frozen.level);

export {};
