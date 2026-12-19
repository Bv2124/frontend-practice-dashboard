# arguments object

**`arguments` is an array-like object that holds every value passed to a non-arrow function.** It has `length` and indexes but no array methods, and in sloppy mode it is live-linked to the named parameters.

## Analogy
`arguments` is the **delivery slip** that lists everything that arrived, whatever the box labels (parameters) say. In sloppy mode the slip and the labels are stuck together with glue; strict mode removes the glue.

## Output
```
1. 1 1 undefined
2. 3 1 2
3. 99
4. 1
5. 1
6. [ false, 'object' ]
7. [object Arguments]
8. 6
9. outer arg
10. [ true, 2 ]
```

## Key points
- `arguments.length` counts what was passed, not what was declared: `show(1)` has length 1, `b` is `undefined`.
- It is not an array: `Array.isArray(arguments)` is `false`; convert with `Array.from(arguments)` or `[...arguments]`.
- Sloppy mode + simple parameters: changing `arguments[0]` changes `a` (mapped).
- `"use strict"` or default/rest/destructured parameters: no mapping.
- Arrow functions have NO own `arguments`; they use the one of the enclosing function.
- Rest parameters (`...args`) are a real array and clearer.
- Its internal type tag is `[object Arguments]`.

## What to say in the interview
"`arguments` is an array-like object of everything passed in. It is not a real array and arrow functions do not have their own. Today I use rest parameters, which give a real array and avoid the sloppy mode aliasing with named parameters."

## Common mistakes
- Calling `arguments.map(...)` (TypeError).
- Using `arguments` inside an arrow function and getting the outer function's values.
- Relying on the sloppy mode link between `arguments[i]` and parameters.

## Common follow-up questions
- Why is `arguments.callee` forbidden in strict mode?
- Does `fn.length` equal `arguments.length`?
