# compose and pipe

**`pipe` chains functions left to right, `compose` chains them right to left.** Each function feeds its result into the next one.

## Analogy
A **factory conveyor belt**: the item goes through washing, cutting, packing. `pipe` reads the stations in belt order, `compose` writes them in the order a mathematician nests them.

## Key points
- `pipe` is a `reduce`: `fns.reduce((value, fn) => fn(value), input)`.
- `compose` is `reduceRight` (or reverse the list and use `pipe`).
- The first function to run receives all the arguments, the others receive one value.
- Empty list returns the identity function.
- Validate inputs early so the error points at the wiring, not at the call.
- Real life: Redux `compose` for enhancers, middleware chains, data transforms, lodash `flow` / `flowRight`.
- Async variant: `fns.reduce((p, fn) => p.then(fn), Promise.resolve(input))`.

## What to say in the interview
"`pipe` is a reduce over the function list where the accumulator is the current value. `compose` is the same with reduceRight. I let the first function take multiple arguments, return the identity for an empty list, and validate that every argument is a function."

## Common mistakes
- Mixing up the direction of `pipe` and `compose`.
- Using `reduce` without an initial value and breaking for the empty list.
- Letting the first function receive only one argument.
- Reversing the input array in place with `fns.reverse()` (mutates, and breaks on the second call).

## Common follow-up questions
- How would you write an async pipe?
- How is this related to middleware?
- How do you debug a pipe?
