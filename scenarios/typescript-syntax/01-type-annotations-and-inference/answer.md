# Type annotations and inference

**A type annotation is a colon and a type after a name (`let n: number`) that tells TypeScript what a variable may hold.** Inference means TypeScript works out the type from the initial value, so you often do not need to write it.

## Analogy
An annotation is a **label on a storage box**: "screws only". Inference is the shop assistant looking at what you put in the box and writing the label for you. You only write the label yourself when the box starts empty or you want it to be wider or narrower than the first item.

## Key points
- Annotate with `name: Type`. Example: `let score: number = 10`.
- When a variable has an initial value, **let inference work**. Do not write `const n: number = 5`.
- `const x = "a"` is typed `"a"` (a literal); `let x = "a"` is typed `string` (widened) because it can change.
- A variable declared without a value needs an annotation (`let winner: string;`).
- `any` turns checking off for that value. Avoid it; use a real type or `unknown`.
- A union of literals (`"light" | "dark"`) restricts a `let` to a small set of values.

## Syntax cheat sheet
| Syntax | Why |
|---|---|
| `let score: number = 10;` | Explicit type; assigning a string later is an error. |
| `const direction = "north";` | `const` infers the literal type `"north"`. |
| `let theme: "light" \| "dark" = "light";` | `let` would widen to `string`; the union keeps it tight. |
| `let winner: string;` | No initial value, so inference has nothing to use. |
| `const prices = [9.5, 20];` | Inferred `number[]`; no annotation needed. |

## What to say in the interview
"I let TypeScript infer when there is an initial value and annotate at boundaries: function parameters, return types, and variables declared without a value. `const` keeps a literal type while `let` widens, so I add a union of literals when I want a `let` restricted. I avoid `any` because it silently disables checking."

## Common mistakes
- Annotating everything (`const n: number = 5`), which is noise.
- Using `any` as a shortcut, then wondering why typos are not caught.
- Expecting `let mode = "dark"` to be typed `"dark"`; it is `string`.
- Declaring `let x;` and relying on implicit `any`.

## Common follow-up questions
- What is the difference between `any` and `unknown`?
- What does `as const` do?
- What is type widening and when does it happen?
