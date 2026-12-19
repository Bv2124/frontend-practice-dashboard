# readonly

**`readonly` is a compile-time modifier that forbids assigning to a property or mutating an array through that type.** It documents "do not change this" and lets the compiler enforce it, but it does not stop changes at runtime.

## Analogy
`readonly` is a **"do not touch" sign on a museum exhibit**. Honest visitors (the compiler) obey it. A determined person could still touch the exhibit (runtime) unless you also put it behind glass (`Object.freeze`).

## Key points
- Property: `readonly x: number`. Array: `readonly string[]` or `ReadonlyArray<string>`. Tuple: `readonly [number, number]`.
- `readonly T[]` has no `push`, `pop`, `splice`, `sort` or `reverse`, and no index assignment.
- A mutable array is assignable to a readonly one, **not** the reverse. So function parameters that only read should be `readonly T[]`.
- `Readonly<T>` is a built-in mapped type, but **shallow**: nested objects stay mutable.
- `DeepReadonly<T>` recurses into objects and arrays.
- Prefer non-mutating updates: spread, `map`, `filter`, `slice`, `toSorted` (or copy before `sort`).
- `as const` produces deeply readonly literals.
- Runtime enforcement needs `Object.freeze` (also shallow).

## What to say in the interview
"I mark inputs that a function should not change as `readonly`, for example `readonly T[]` parameters, so the function cannot mutate the caller's array and callers can pass either kind. For state objects I use `Readonly` or a `DeepReadonly` helper, because the built-in is shallow. It is compile-time only, so where runtime safety matters I add `Object.freeze` or use an immutable update library."

## Common mistakes
- Thinking `Readonly<T>` protects nested objects.
- Thinking `readonly` blocks mutation at runtime.
- Calling `.sort()` on a readonly array (compile error) or on a state array (a silent runtime bug).
- Declaring a parameter as `T[]` when the function never mutates it, forcing callers to copy.

## Common follow-up questions
- Why is `string[]` assignable to `readonly string[]` but not the other way?
- `const` versus `readonly`: what is the difference?
- How does immutability help `React.memo` and `useState`?
