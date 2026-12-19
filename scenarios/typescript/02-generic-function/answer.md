# Generic function

**Generics** let one function work with many types while remembering which type was used. A type parameter such as `T` is a variable for a type.

## Analogy
A generic is a **labelled box**: "a box of `T`". You can put anything in, but whatever comes out is exactly the thing that went in, not a mystery `any`.

## Key points
- `function firstItem<T>(items: T[]): T | undefined`: TypeScript infers `T` from the argument.
- `K extends keyof T` limits `K` to real property names of `T`.
- `T[K]` is an **indexed access type**: the type of property `K` on `T`.
- Prefer generics over `any`: `any` loses the type, generics keep it.

## What to say in the interview
"I use a type parameter so the output type depends on the input type. For `pluck` I constrain the key with `keyof T` so a typo is a compile error, and the return type `T[K][]` stays precise."

## Common mistakes
- Using `any` and losing all type safety.
- Forgetting the constraint, so `item[key]` does not compile.
- Adding a generic that is used only once (it adds nothing).

## Common follow-up questions
- What is the difference between `T extends object` and `T`?
- How do you write a generic React hook, e.g. `useFetch<T>`?
