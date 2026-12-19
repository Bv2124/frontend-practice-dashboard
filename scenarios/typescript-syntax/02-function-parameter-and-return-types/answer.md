# Function parameter and return types

**Parameter and return type annotations describe what a function accepts and what it gives back.** They turn a wrong call (`add("1", 2)`, a missing argument) into a compile error instead of a runtime surprise.

## Analogy
A function signature is a **vending machine panel**: it says what coins go in (parameters) and what drops out (return type). Optional parameters are the "extra sugar" button you may skip; `void` is a machine that only makes a noise and gives nothing back.

## Key points
- Parameters are always annotated: `(a: number, b: number)`. Without it they are implicit `any`, which strict mode rejects.
- The return type goes after the parentheses: `): number`. It is often inferred, but explicit return types on exported functions catch mistakes early and document intent.
- `last?: string` is optional; inside the function it is `string | undefined`, so narrow it first.
- `greeting = "Hello"` is a default; callers may skip it and the type is inferred.
- `void` means "no useful return value".
- Optional parameters must come after required ones.

## Syntax cheat sheet
| Syntax | Why |
|---|---|
| `function add(a: number, b: number): number` | Typed inputs and output. |
| `function greet(name: string, greeting = "Hello"): string` | Default makes the argument optional; type inferred. |
| `function initials(first: string, last?: string): string` | `?` marks an optional parameter. |
| `function log(message: string): void` | No return value. |
| `const double = (n: number): number => n * 2;` | Same annotations on an arrow function. |

## What to say in the interview
"I annotate every parameter and, for exported functions, the return type, so the contract is explicit and a wrong return is flagged at the function rather than at the caller. I use `?` for optional parameters and narrow before use, defaults when there is a sensible fallback, and `void` for functions called for their side effect."

## Common mistakes
- Leaving parameters unannotated (implicit `any`).
- Using `any` as a return type, which hides bugs in the caller.
- Using an optional parameter without handling `undefined`.
- Returning a value from a function typed `void` (callers can still ignore it, which causes confusion).
- Putting an optional parameter before a required one.

## Common follow-up questions
- When is it fine to leave the return type to inference?
- What is the difference between `void`, `undefined` and `never`?
- How do you type a function that is passed as a parameter (a callback)?
