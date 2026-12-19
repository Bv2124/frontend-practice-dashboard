# Currying output

**Currying turns a function of many arguments into a chain of functions that each take one.** Every stage remembers the earlier arguments through a closure.

## Analogy
Ordering a coffee in **three steps**: first you say the size, then the milk, then the syrup. The barista remembers each answer until the cup is complete.

## Output
```
1. 6
2. function 1
3. 6
4. 6 6 6 6
5. 1 0
6. outer runs, a = 1
7. between the two calls
8. inner runs, b = 2
9. result: 3
```

## Key points
- `add(1)(2)(3)` calls three functions; each inner one closes over the earlier arguments.
- `add(1)` returns a function waiting for `b`; it does not run the final addition yet.
- Code in the outer function runs at the **first** call, code in the inner function at the **second**.
- A generic `curry(fn)` compares `args.length` with `fn.length` to decide between calling `fn` and returning another function.
- `fn.length` ignores default and rest parameters: `(a, b = 2, c) => {}` has length 1, so such functions cannot be curried automatically.
- Currying makes small, reusable functions, e.g. `const add10 = add(10)`.

## What to say in the interview
"Currying means a function takes its arguments one at a time and returns a new function until it has all of them. It works because of closures. A generic curry checks `fn.length` and collects arguments until it has enough."

## Common mistakes
- Confusing currying (one argument per call) with partial application (some arguments fixed at once).
- Using `fn.length` with default or rest parameters.
- Expecting the inner code to run when the outer function is called.

## Common follow-up questions
- How do you curry a function with a variable number of arguments?
- How is `Function.prototype.bind` related to partial application?
