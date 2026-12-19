# curry

**Currying turns `f(a, b, c)` into `f(a)(b)(c)`.** The curried function collects arguments until it has enough, then calls the original.

## Analogy
Ordering at a **sandwich counter**: you can say the bread, then the filling, then the sauce in separate sentences. The cook only starts when the order is complete.

## Key points
- Use `fn.length` to know when you have enough arguments.
- Return a function that closes over the arguments collected so far (closure).
- Combine arguments with `[...args, ...more]`. This creates a new array, so each partial result is independent.
- Recursion: the inner function calls `curried` again with the merged args.
- Allowing several arguments per call (`c(1, 2)(3)`) is expected in interviews.
- `fn.length` ignores rest parameters and parameters after the first default value. For those, accept an explicit arity: `curry(fn, arity)`.
- Currying differs from partial application: currying always turns a function into unary steps; partial application fixes some arguments in one step.

## What to say in the interview
"I compare the number of collected arguments with `fn.length`. If there are enough I call the function, otherwise I return a closure that merges the new arguments with the old ones and tries again. Because I never mutate the saved array, partially applied functions can be reused safely."

## Common mistakes
- Pushing into one shared array, so `add1` remembers values from earlier calls.
- Only supporting one argument per call.
- Using `===` instead of `>=` when comparing the argument count.
- Forgetting `this` (use `fn.apply(this, args)`).

## Common follow-up questions
- Curry vs partial application?
- Placeholder support?
- What about functions with rest or default parameters?
