# var in a loop with setTimeout

**Scope** decides which variable a function sees. `var` has one variable per function; `let` has one variable per block (and per loop iteration).

## Analogy
`var` is **one whiteboard** shared by every callback: by the time they read it, the loop has written `3` on it. `let` gives **every iteration its own sticky note**.

## Output
```
var loop: 3
var loop: 3
var loop: 3
let loop: 0
let loop: 1
let loop: 2
```

## Key points
- The loop runs synchronously and finishes first (`i` becomes `3`).
- `setTimeout` callbacks go to the macrotask queue and run **after** the current code.
- Each callback closes over the **same** `i`, so all see `3`.
- With `let`, each iteration gets a fresh binding, so the closures keep `0`, `1`, `2`.
- Old fix: wrap in an IIFE `(function (n) { ... })(i)` to copy the value.

## What to say in the interview
"The callbacks run after the loop, and with `var` they share one `i`, which is already 3. With `let` every iteration has its own binding, so each closure remembers its own value."

## Common follow-up questions
- Does `setTimeout(fn, 0)` run immediately?
- How would you fix the `var` version without `let`?
