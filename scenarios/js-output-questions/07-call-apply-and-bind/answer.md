# call, apply and bind

**`call` and `apply` run a function right now with a chosen `this`; `bind` returns a new function with `this` (and optional arguments) fixed for later.**
The only difference between `call` and `apply` is how the arguments are passed.

## Analogy
`call` / `apply` = **lend the tool for one job**. `bind` = **buy a copy of the tool that is already glued to one owner**.

## Output
```
1. call: Hi, Ada!
2. apply: Hello, Bob?
3. bound: Hey, Ada.
4. call on bound: Hey, Ada!
5. names: greet | bound greet
6. lengths: 2 | 1
7. max: 9
8. plain call: Yo, undefined!
```

## Key points
- `fn.call(thisArg, a, b)`: arguments one by one. `fn.apply(thisArg, [a, b])`: arguments in an array.
- `fn.bind(thisArg, a)` does not run anything. It returns a new function with `this` fixed and `a` pre-filled (partial application).
- A bound function ignores a different `this` passed to `call`, `apply` or another `bind`.
- The bound function is named `bound greet` and its `length` is reduced by the number of pre-filled arguments.
- `apply` used to spread arrays (`Math.max.apply(null, arr)`); today use spread `Math.max(...arr)`.

## What to say in the interview
"`call` and `apply` invoke immediately, the first one takes arguments in a list and the other one in an array. `bind` returns a new function with `this` locked in and optional leading arguments, and a locked `this` cannot be changed again."

## Common mistakes
- Writing `fn.bind(obj)` and forgetting to call the result.
- Expecting `call` to override an already bound `this`.
- Passing an array to `call` (it becomes one argument).

## Common follow-up questions
- Implement your own `bind` (polyfill).
- What does `new` do with a bound function?
- How does `call` help with borrowing array methods (`Array.prototype.slice.call(arguments)`)?
