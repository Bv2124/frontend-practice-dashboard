# sum(1)(2)(3)()

**This is a variadic currying pattern: every call returns a new function that remembers the total so far, and an empty call ends the chain.** It tests closures and recursion in a function that returns itself.

## Analogy
A **running tab at a bar**: each order (`(2)`) is added to the slip and the waiter hands you back the slip. When you ask for the bill (empty call) you get the total.

## Key points
- A closure keeps the total for each chain. No global variable, so chains are independent.
- Helper `next(total)` returns `(...values) => values.length ? next(total + sum of values) : total`.
- The empty call is the **stop signal**, because a function cannot know how many calls are coming.
- Do not mutate a shared total: `a = sum(1)` can be reused, `a(2)()` and `a(10)()` start from `1` each time.
- Without the stop signal you can return a function with `valueOf` / `toString` so `+sum(1)(2)` works through type coercion.
- Fixed arity `curry(fn)` is different: it stops when `args.length >= fn.length`.

## What to say in the interview
"I write a helper `next(total)` that returns a function. If that function receives arguments it returns `next(total + them)`, otherwise it returns the total. The total lives in a closure, not in a global, so every chain is independent and an intermediate function can be reused safely."

## Common mistakes
- Using a module level `total` (second chain starts with an old value).
- Mutating the closure variable, so a reused intermediate function accumulates.
- Testing `if (!value)`, which stops the chain when someone passes `0`.
- Forgetting `sum()` should return `0`.

## Common follow-up questions
- Make `sum(1)(2)(3)` coerce to a number using `valueOf`.
- Write a generic `curry(fn)`.
- What is the difference between currying and partial application?
