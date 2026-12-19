# Union types and narrowing

A **union type** (`A | B`) says "this value is one of several types". To use it safely you must **narrow** it: prove to TypeScript which member you have.

Write these four functions without using `any` and without type assertions (`as`).

| Function | Input type | Behaviour |
|---|---|---|
| `formatId(id)` | `string \| number` | string: trim and upper-case it. number: pad to 4 digits (`7` gives `"0007"`). |
| `describe(value)` | `string \| string[] \| null \| undefined` | `null` or `undefined`: `"nothing"`. string: `"text: <value>"`. array: `"list of <n>"`. |
| `formatWhen(when)` | `Date \| number \| string` | Date: its ISO string. number: treat as milliseconds since 1970 and return the ISO string. string: return it unchanged. |
| `move(pet)` | `Fish \| Bird` | Fish has `swim()`, Bird has `fly()`. Call the right one and return its text. |

```ts
formatId("  ab12 ");   // "AB12"
formatId(7);           // "0007"
describe(null);        // "nothing"
describe(["a", "b"]);  // "list of 2"
describe("hi");        // "text: hi"
formatWhen(0);         // "1970-01-01T00:00:00.000Z"
```

Press **Run** to see the output and **Check types** to run `tsc --noEmit`.
