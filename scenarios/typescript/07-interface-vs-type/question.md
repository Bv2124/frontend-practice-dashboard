# interface vs type

Both `interface` and `type` can describe the shape of an object, so interviewers ask **when you would pick which**.

Complete the declarations in the starter. For each requirement choose the keyword that **can express it**, and add a one line comment saying why.

| # | Requirement | Hint on the choice |
|---|---|---|
| 1 | `Animal` has `name: string`. `Dog` is an `Animal` with an extra `bark(): string`. | extending an object shape |
| 2 | A library-style `AppConfig` is declared in two separate places: first `{ apiUrl: string }`, later `{ debug: boolean }`. The final type needs both fields. | the same name declared twice |
| 3 | `Status` is exactly one of `"idle"`, `"loading"`, `"done"`. | a union of literals |
| 4 | `Result<T>` is either `{ ok: true; data: T }` or `{ ok: false; error: string }`. | a union of objects |
| 5 | `Point` is a pair `[number, number]`. | a tuple |
| 6 | A class `Logger` must promise `log(message: string): void`. | a contract for a class |
| 7 | `AdminUser` = `User` plus `permissions: string[]`, written with an intersection. | combining two types |

Then make the demo code at the bottom type check with no `any`.

Press **Run** to see the output and **Check types** to run `tsc --noEmit`.
