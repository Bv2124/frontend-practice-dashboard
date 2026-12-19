# as const and satisfies

Two features that keep **precise types** while still checking your data.

## Part 1: `as const`
```ts
const ROUTES = ["home", "about", "contact"];   // inferred as string[]
```
1. Make `ROUTES` a **readonly tuple of literals**.
2. Derive `type Route` (`"home" | "about" | "contact"`) from it.
3. Write `isRoute(value: string): value is Route` that uses the array at runtime.

## Part 2: `satisfies`
A palette allows each colour as a hex string or an RGB tuple:

```ts
type Colour = string | [number, number, number];
type PaletteKey = "red" | "green" | "blue";
```

4. Write `palette` so it is **checked** against `Record<PaletteKey, Colour>` (a typo such as `gren` is an error, a missing key is an error)...
5. ...but each property keeps its **own** type: `palette.green.toUpperCase()` compiles (it is a `string`) and `palette.red.map(...)` compiles (it is a tuple).
6. Show why a plain annotation `const palette: Record<PaletteKey, Colour>` is not enough (every value becomes the `Colour` union).

## Part 3: combine
7. `const SETTINGS = { theme: "dark", pageSize: 20 } as const satisfies { theme: string; pageSize: number }` keeps `theme` as the literal `"dark"`.

Press **Run** to see the output and **Check types** to run `tsc --noEmit`.
