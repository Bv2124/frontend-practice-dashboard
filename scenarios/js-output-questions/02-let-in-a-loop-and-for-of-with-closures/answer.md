# let in a loop (and for...of) with closures

**Every iteration of a `let` / `const` loop gets its own fresh binding, so closures created inside keep their own value.**
The subtle part: `for (let ...)` copies the variable into the next iteration *before* running the update step.

## Analogy
Each lap of the loop is handed a **new sticky note** with the current number copied onto it. A closure keeps the note from its own lap, not the notes from later laps.

## Output
```
1. let closures: 0,1,2
2. var closures: 3,3,3
3. let with i++ in body: 1,3
4. for...of const: ann,bob,cy
5. private state: 1 2 2
6. first lap runs, c is 0
7. TypeError: Assignment to constant variable.
```

## Key points
- `let` in a `for` header creates a new binding per iteration; the old value is copied in, then the update (`i++`) runs on the new copy.
- So a closure keeps the binding of the lap it was created in. Changing `i` inside the body changes **that** lap's binding, which the closure sees.
- `for (const x of list)` also gives a new `x` every lap. Use `const` when you do not reassign.
- `var` has one binding for the whole function, so an array of closures all return the final value.
- Each closure keeps private state: calling `++n` in one closure does not touch the others.

## What to say in the interview
"With `let` each iteration has its own binding, so an array of closures remembers one value per lap. The engine copies the value to the next lap's binding before the update runs, which is why a change made in the body is visible to the closure from that lap only."

## Common mistakes
- Thinking `let` makes the loop variable immutable. Only `const` does that, and a classic `for (const i = 0; ...; i++)` throws on the first update.
- Forgetting that a mutation inside the body is seen by the closure of the **same** lap.
- Using `var` and expecting a per-lap value.

## Common follow-up questions
- What happens with `for (const i = 0; i < 3; i++)` and why?
- How does a `for...of` loop differ from a `for...in` loop with closures?
- How did the spec make `let` loops behave this way (copy per iteration)?
