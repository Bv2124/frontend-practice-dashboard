# Union and literal types

Replace wide types such as `string` with precise unions, so invalid values are compile errors.

| Item | Requirement |
|---|---|
| `Theme` | exactly `"light"` or `"dark"` |
| `toggle(theme)` | takes a `Theme`, returns the other `Theme` |
| `Id` | a `string` or a `number` |
| `describeId(id)` | `describeId(7)` is `"#7"`, `describeId("ab")` is `"#ab"` |
| `findUser(id)` | returns the name `"Asha"` for id `1`, and **`null`** for anything else. Type: `string \| null` |
| `Status` | exactly `200`, `404` or `500`. `notFound` must be `404` |

## Syntax you need

```ts
// union of types: one OR the other
type Input = string | number;

// literal types: one exact value
type Direction = "up" | "down" | "left" | "right";
let move: Direction = "up";
// move = "sideways";          // error

// number literals work too
type Dice = 1 | 2 | 3 | 4 | 5 | 6;
```

```ts
// a value that may be missing
function find(list: string[], text: string): string | null {
  return list.find((item) => item === text) ?? null;
}
```

## How it is checked

* **Run** prints `PASS` or `FAIL` lines. All lines must say `PASS`.
* **Check types** (`tsc --noEmit`, strict) must report no errors. Each alias is compared with the exact union it should be.
* The `@ts-expect-error` lines in the CHECKS block (`toggle("blue")`, `describeId(true)`, an invalid status, assigning `null` to a `string`) must stay valid. Do not edit the CHECKS block.
