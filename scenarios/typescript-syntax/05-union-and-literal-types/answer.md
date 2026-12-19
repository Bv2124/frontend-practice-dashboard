# Union and literal types

**A union type (`A | B`) says a value is one of several types; a literal type (`"light"`, `404`) says it is exactly one value.** Together they let you describe a small set of allowed values precisely, which is TypeScript's replacement for many `enum`s.

## Analogy
A union is a **drop-down menu**: you can only pick one of the listed options. A literal type is a menu with a single option. `string` on the other hand is a free text box: anything goes, including typos.

## Key points
- `type Theme = "light" | "dark"` gives autocomplete and rejects `"blue"`.
- `string | null` models "may be missing"; with strict null checks you must handle `null` before using the value.
- On a union you can only use members that **every** option has; to use more, you narrow first (next exercise).
- Literal unions can be strings, numbers or booleans.
- A `type` alias gives the union a name you can reuse in parameters and returns.
- Unions are erased at runtime; they only exist for the compiler.

## Syntax cheat sheet
| Syntax | Why |
|---|---|
| `type Theme = "light" \| "dark";` | Only these two strings are allowed. |
| `function toggle(theme: Theme): Theme` | Input and output are both restricted. |
| `type Id = string \| number;` | Accept either kind of id. |
| `function findUser(id: number): string \| null` | The caller must handle the "not found" case. |
| `type Status = 200 \| 404 \| 500;` | Numeric literals work the same way. |

## What to say in the interview
"I use unions of literals to describe a fixed set of values, such as themes or statuses. It gives autocomplete and compile errors for typos, and it has no runtime cost, unlike an enum. For values that may be missing I return `T | null` so strict mode forces the caller to handle it."

## Common mistakes
- Typing a fixed set as plain `string`, so typos compile.
- Calling a method that only one member of the union has, without narrowing.
- Returning `undefined` where the type says `null` (or the reverse).
- Forgetting that `let x = "light"` widens to `string` unless annotated.

## Common follow-up questions
- What is a discriminated union?
- How do you get a union type from an array or object with `as const`?
- What does `NonNullable<T>` do?
