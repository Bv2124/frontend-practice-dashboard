# IIFE closure

**An IIFE (Immediately Invoked Function Expression) creates a private scope that runs right away.** Closures created inside it keep their own copy of the variables, which solved the `var`-in-a-loop problem before `let`.

## Analogy
Each loop round hands the closure its **own locker** (the IIFE scope) with the value inside. Without the IIFE, all closures share one locker that ends up holding `3`.

## Output
```
1. [ 3, 3, 3 ]
2. [ 0, 1, 2 ]
3. 2 undefined
4. undefined
5. 42
```

## Key points
- With `var`, all three functions close over the same `i`, which is `3` after the loop.
- `(function (n) { ... })(k)` copies the current `k` into a new variable `n` per iteration.
- The module pattern: an IIFE returns an object of functions; the variables stay private.
- `typeof count` outside is `"undefined"` because `count` only exists inside the IIFE (and `typeof` on an undeclared name does not throw).
- Inside a function, `var x` is hoisted, so an earlier `console.log(x)` sees `undefined`, not the outer `x`.
- Arrow functions can be IIFEs too: `(() => 42)()`.

## What to say in the interview
"An IIFE creates a new scope on the spot. Passing the loop variable in as an argument gives each closure its own copy. Today `let` does this automatically, but IIFEs are still how the module pattern keeps state private."

## Common mistakes
- Forgetting the wrapping parentheses (a function statement cannot be invoked directly).
- Believing the IIFE copies a variable by reference: primitives are copied by value.
- Forgetting that a hoisted inner `var` shadows the outer variable for the whole function.

## Common follow-up questions
- Why does the code need parentheses around the function?
- Is the module pattern still relevant with ES modules?
