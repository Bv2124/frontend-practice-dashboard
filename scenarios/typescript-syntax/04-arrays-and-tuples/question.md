# Arrays and tuples

Type five collections correctly so that wrong items and wrong positions become compile errors.

| Variable | Type to use |
|---|---|
| `names` | an array of strings, `string[]` (it currently contains a number!) |
| `scores` | an array of numbers written with the generic form `Array<number>` |
| `weekdays` | a **read-only** array of strings (no `push`) |
| `entry` | a tuple: first a `string` key, then a `number` value (the value must really be the number `31`) |
| `minMax(nums)` | returns a tuple `[number, number]`: the smallest, then the largest |

## Syntax you need

```ts
// array: type followed by []
const cities: string[] = ["Pune", "Oslo"];
// the same, generic spelling
const counts: Array<number> = [1, 2, 3];

// read-only array: no push / pop / sort in place
const colours: readonly string[] = ["red", "green"];
// colours.push("blue");   // error
```

```ts
// tuple: fixed length, a type for each position
const point: [number, number] = [10, 20];
const [x, y] = point;          // destructuring keeps the types

// returning a tuple from a function
function range(a: number, b: number): [number, number] {
  return [Math.min(a, b), Math.max(a, b)];
}
```

## How it is checked

* **Run** prints `PASS` or `FAIL` lines. All lines must say `PASS`.
* **Check types** (`tsc --noEmit`, strict) must report no errors; each variable's type is compared with the expected one.
* The `@ts-expect-error` lines in the CHECKS block (pushing a wrong item, pushing to a read-only array, a wrong tuple, an out-of-range tuple index) must stay valid. Do not edit the CHECKS block.
