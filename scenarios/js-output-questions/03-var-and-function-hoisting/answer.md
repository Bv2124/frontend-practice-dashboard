# var and function hoisting

**Hoisting means declarations are registered before any code runs.** `var` is created and set to `undefined`, function declarations are created with their body, and function expressions only get the `var` part.

## Analogy
Before a play starts, the stage crew **puts name tags on every chair** (declarations). Function declarations also bring their costume along; `var` chairs are empty until the actor sits down (the assignment line).

## Output
```
1. typeof a: undefined
2. a: undefined
3. a after assignment: 5
4. hoisted(): I am hoisted
5. typeof expr: undefined
6. TypeError: expr is not a function
7. typeof dup before: function
8. typeof dup after: number
```

## Key points
- `var x` is hoisted and initialised to `undefined`. The assignment `x = 5` stays where you wrote it.
- A function **declaration** is hoisted completely, so you can call it before its line.
- A function **expression** (`var f = function () {}`) hoists only the variable `f` (as `undefined`), so calling it early throws `TypeError: f is not a function`.
- If a `var` and a function declaration share a name, the function wins at the start, then the assignment overwrites it when it runs.
- Only the declaration moves. Nothing in your code is physically rearranged.

## What to say in the interview
"Hoisting is the engine creating bindings in a first pass. `var` starts as `undefined`, function declarations start with their full body, and function expressions are just a `var` until the assignment line runs."

## Common mistakes
- Thinking the value is hoisted too (`var a = 5` does not give 5 above the line).
- Calling a function expression before it is assigned.
- Believing `let` and `const` are not hoisted at all (they are, but stay in the temporal dead zone).

## Common follow-up questions
- Are `let` and `const` hoisted? What is the temporal dead zone?
- Why does the order inside a function body not matter for function declarations?
- What is the difference between a function declaration and an arrow function in terms of hoisting?
