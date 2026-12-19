# unknown vs any

Data from outside your program (JSON, user input, `catch` blocks) has a type you cannot trust.
Write a small **safe parser** for this JSON and show why `unknown` is safer than `any`.

```ts
interface User { id: number; name: string; tags: string[] }
```

## Tasks

| # | Task | Expected |
|---|---|---|
| 1 | `parseJson(text)` returns `unknown`. It must not throw: on invalid JSON return `null`. | `parseJson("{bad")` gives `null` |
| 2 | `isUser(value: unknown): value is User` checks the **shape** (object, number id, string name, string array tags). | `isUser({ id: 1 })` gives `false` |
| 3 | `loadUser(text)` returns `User` or throws `Error("Invalid user")`. | uses 1 and 2, no `any`, no `as` |
| 4 | `errorMessage(err: unknown)` turns any thrown value into a string. | works for `Error`, string and number |
| 5 | Show the difference: the `any` version compiles but crashes at runtime, the `unknown` version will not compile until you check. | |

Press **Run** to see the output and **Check types** to run `tsc --noEmit`.
