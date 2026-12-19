# typeof null and NaN

**`typeof null` is `"object"` (a bug from the first version of JavaScript) and `NaN` is of type `number` yet not equal to itself.**
Use `=== null`, `Number.isNaN` and `Array.isArray` for reliable checks.

## Analogy
`NaN` is a **"not a valid number" sign that is still printed on a number's sign-board**: it is in the number family, but any two such signs are never considered the same.

## Output
```
1. typeof null: object
2. typeof undefined: undefined
3. typeof NaN: number
4. typeof []: object
5. typeof class: function
6. typeof notDeclared: undefined
7. typeof typeof 1: string
8. NaN === NaN: false
9. 0 / 0: NaN and NaN
10. isNaN('abc'): true
11. Number.isNaN('abc'): false
12. Number.isNaN(NaN): true | Object.is: true
13. includes vs indexOf: true -1
14. is null: true | is array: true
15. is object (wrong): true
```

## Key points
- `typeof null === "object"` is a historical bug that cannot be fixed without breaking the web.
- `typeof NaN === "number"`: NaN is a special number value (not-a-number result of an invalid math operation).
- `NaN !== NaN`. Detect it with `Number.isNaN(x)` or `Object.is(x, NaN)`.
- Global `isNaN("abc")` converts to a number first, so it returns `true` for non-numbers. `Number.isNaN` does not convert.
- `typeof []` is `"object"`; use `Array.isArray`. `typeof function` and `typeof class` are `"function"`.
- `typeof` of a never declared name is `"undefined"` and does not throw.

## What to say in the interview
"`typeof null` is 'object' because of a legacy bug, so I check null with `=== null`. NaN is a number that is not equal to itself, so I use `Number.isNaN`, which, unlike the global `isNaN`, does not coerce the value first."

## Common mistakes
- Checking for an object with `typeof x === "object"` and forgetting that `null` passes.
- Using `x === NaN` (always false).
- Using the global `isNaN` on strings and getting surprising `true` results.

## Common follow-up questions
- How do you check for a plain object (not null, not an array)?
- What is the difference between `null` and `undefined`?
- `[NaN].includes(NaN)` vs `[NaN].indexOf(NaN)`: what happens and why?
