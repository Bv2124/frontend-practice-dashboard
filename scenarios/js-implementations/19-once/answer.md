# once

**`once` is a higher order function that wraps another function so it runs a single time and then keeps returning the first result.** It is a small, clean test of closures.

## Analogy
A **one time password**: the first use works, every later attempt just gets the result of the first one. The wrapper holds a note (`called`, `result`) in its backpack, which is the closure.

## Key points
- State lives in the closure: `let called = false; let result;`.
- Use a boolean flag. Checking `result === undefined` breaks for functions that legitimately return `undefined`.
- Use a regular `function` and `fn.apply(this, args)` to keep `this` and arguments.
- Optional: release `fn` (`fn = null`) after the first call so it can be garbage collected.
- Real use: initialisation code, analytics "page viewed" events, `addEventListener(..., { once: true })` alternatives.

## What to say in the interview
"I keep a `called` flag and the `result` in a closure. The first call runs the function with the original `this` and arguments and stores the result. Later calls just return it. I use a flag instead of testing the result so functions returning `undefined` still run only once."

## Common mistakes
- Using an arrow function wrapper and losing `this`.
- Testing `if (!result)`, which re-runs when the result is falsy.
- Setting the flag AFTER calling `fn`, which allows a recursive call to run `fn` twice.

## Common follow-up questions
- What if `fn` throws? (Decide: set the flag before the call and keep the error, or allow retry.)
- How do you make an async version safe for concurrent callers?
- How is it different from `memoize`?
