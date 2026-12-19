# Type annotations and inference

Fix five variables so TypeScript knows their **real types**, and so wrong assignments become compile errors.

1. `score` must be a `number` that starts at `10` and then gets `+= 5` (so it ends at `15`). It is currently `any` and holds a string.
2. `direction` must have the exact type `"north"` (a literal). Let inference do the work.
3. `theme` must only accept `"light"` or `"dark"`.
4. `winner` is declared first and assigned later. It must be a `string` and end as `"Asha"`.
5. `prices` must be inferred as `number[]` (no `any`).

## Syntax you need

```ts
// annotation: name, colon, type
let count: number = 0;

// inference: the type comes from the value, no annotation needed
const city = "Pune";          // type: "Pune"  (const keeps the literal)
let town = "Pune";            // type: string  (let widens)

// declared first, assigned later: annotation required
let label: string;
label = "hello";
```

```ts
// a union of literals restricts which strings are allowed
let level: "low" | "high" = "low";
level = "high";               // ok
// level = "mid";             // error
```

## How it is checked

* **Run** prints `PASS` or `FAIL` lines. All lines must say `PASS`.
* **Check types** (`tsc --noEmit`, strict) must report no errors.
* The `@ts-expect-error` lines and the `Expect<Equal<...>>` lines at the bottom (in the CHECKS block) prove the types are tight. If you make a type too loose (e.g. `any`), the `@ts-expect-error` becomes an "unused directive" error. Do not edit the CHECKS block.
