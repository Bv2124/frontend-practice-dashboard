# TDZ with let and const

**The temporal dead zone (TDZ) is the time between entering a scope and the line that declares a `let` / `const` / `class`.** Touching the name in that window throws a `ReferenceError`.

## Analogy
The name is **reserved but locked**. You get a table at a restaurant with your name on it, but you cannot sit until the host reaches your reservation line.

## Output
```
1. ReferenceError: Cannot access 'early' before initialization
2. after declaration: now initialised
3. ReferenceError: Cannot access 'level' before initialization
4. after inner declaration: inner
5. typeof missing: undefined
6. ReferenceError: Cannot access 'late' before initialization
7. ReferenceError: Cannot access 'b' before initialization
8. pair(1): 1,2
```

## Key points
- `let` and `const` ARE hoisted: the binding exists from the start of the block, but it is uninitialised.
- Reading it (even with `typeof`) before the declaration throws `Cannot access 'x' before initialization`.
- Because the inner binding is hoisted, it **shadows** an outer variable of the same name for the whole block.
- Default parameters have a TDZ too: `function f(a = b, b = 1)` fails because `b` is not ready yet.
- `typeof` of a totally undeclared name is safe (`'undefined'`), but typeof of a TDZ name throws.

## What to say in the interview
"`let` and `const` are hoisted but not initialised until their line runs. Between the start of the block and that line the variable is in the temporal dead zone, and any access throws a ReferenceError, which is also why an inner `let` shadows an outer variable for the whole block."

## Common mistakes
- Saying that `let` is not hoisted. If it were not, the outer variable would be printed instead of throwing.
- Assuming `typeof` never throws.
- Declaring a variable late in a block that already reads it above.

## Common follow-up questions
- Why was the TDZ introduced instead of making `let` behave like `var`?
- Does `class` have a TDZ?
- How does a transpiler (Babel) emulate the TDZ?
