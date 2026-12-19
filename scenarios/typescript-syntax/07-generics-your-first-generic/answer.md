# Generics: your first generic

**A generic is a type parameter (`<T>`) that lets one function, interface or class work with many types while keeping the exact type that was used.** TypeScript infers `T` from the arguments, so the output type depends on the input type.

## Analogy
A generic is a **labelled storage box**: "a box of T". The box design is the same for books or shoes, but once you put books in, the label says "books", and what you take out is a book, not a mystery item (`any`).

## Key points
- Declare the parameter after the name: `function last<T>(...)`, `interface Box<T>`.
- Use `T` in the parameters AND in the return type; that link is what makes it useful.
- TypeScript infers `T` from the call; write `makeBox<string>("x")` only when inference cannot decide.
- `T extends X` is a **constraint**: `T` can be any type that has at least the shape `X`.
- A generic used only once adds nothing; `any` loses the link entirely.
- Convention: `T` for a type, `K` for a key, `U` for a second type.

## Syntax cheat sheet
| Syntax | Why |
|---|---|
| `function last<T>(items: T[]): T \| undefined` | Output type follows the input type. |
| `interface Box<T> { value: T }` | A reusable container shape. |
| `function makeBox<T>(value: T): Box<T>` | `makeBox(42)` is `Box<number>`. |
| `function longest<T extends { length: number }>(a: T, b: T): T` | Constraint: only things with `length`. |

## What to say in the interview
"A generic keeps the relationship between input and output types without losing information the way `any` does. I add a constraint with `extends` when the function needs a member of `T`, such as `length`. I usually let TypeScript infer the type argument and write it explicitly only when it can't."

## Common mistakes
- Using `any` and losing the link between input and output.
- Forgetting the constraint, so `a.length` fails to compile.
- Writing `<T>` but never using `T` twice (a pointless generic).
- Returning `T` when the array might be empty (it should be `T | undefined`).

## Common follow-up questions
- How do you constrain a key to a property of an object (`K extends keyof T`)?
- How do you write a generic React hook such as `useFetch<T>`?
- What is a default type parameter?
