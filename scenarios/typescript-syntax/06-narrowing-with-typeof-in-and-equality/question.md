# Narrowing with typeof, in and equality

TypeScript will not let you call `v.toUpperCase()` on a `string | number`. **Narrow** the value with a check first, then use it. Fix the four functions (they currently have compile errors and some crash at runtime).

| Function | Behaviour |
|---|---|
| `formatValue(v: string \| number)` | string: upper-case it (`"abc"` is `"ABC"`). number: two decimals (`3.14159` is `"3.14"`, `0` is `"0.00"`) |
| `shout(text: string \| null)` | `null` gives `"(nothing)"`, otherwise the text in upper-case |
| `move(pet: Fish \| Bird)` | a `Fish` returns `pet.swim()`, a `Bird` returns `pet.fly()` (use the `in` operator) |
| `greet(name?: string)` | a name gives `"Hello, Asha!"`; missing or empty gives `"Hello, stranger!"` (use truthiness) |

## Syntax you need

```ts
// typeof narrows primitives
function size(x: string | number): number {
  if (typeof x === "string") {
    return x.length;       // x is string here
  }
  return x;                // x is number here
}

// equality narrows null / undefined
function len(s: string | null): number {
  if (s === null) return 0;
  return s.length;         // s is string
}
```

```ts
// `in` narrows objects by a property name
type Car = { drive: () => void };
type Boat = { sail: () => void };
function go(v: Car | Boat) {
  if ("drive" in v) v.drive();   // Car
  else v.sail();                 // Boat
}

// truthiness: removes undefined, null, "", 0
function label(n?: string) {
  return n ? n : "none";
}
```

## How it is checked

* **Run** prints `PASS` or `FAIL` lines. All lines must say `PASS` (a function that throws shows as `FAIL`).
* **Check types** (`tsc --noEmit`, strict) must report no errors: the starter fails because each body uses an un-narrowed union.
* The `@ts-expect-error` lines in the CHECKS block must stay valid, so keep the function signatures as they are (do not widen them to `any`). Do not edit the CHECKS block.
