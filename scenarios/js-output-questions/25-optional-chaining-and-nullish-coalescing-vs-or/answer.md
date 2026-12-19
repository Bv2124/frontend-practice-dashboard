# ?. and ?? vs ||

**`?.` short-circuits on `null`/`undefined`, and `??` replaces only `null`/`undefined`.** `||` replaces every falsy value, which silently throws away valid `0`, `""` and `false`.

## Analogy
`||` is a strict bouncer: "anything that looks empty is turned away". `??` is a bouncer who only turns away people who truly are **nobody** (`null`/`undefined`). `?.` is a polite "if nobody is home, don't knock, just walk away".

## Output
```
1. undefined
2. undefined
3. 10
4. 0
5. n/a
6. ""
7. false
8. undefined
9. hits: 0
10. NaN 5
```

## Key points
- `user.profile?.city` returns `undefined` instead of throwing when `profile` is `null`.
- `0 || 10` is `10` (bug for a counter), `0 ?? 10` is `0`.
- `false ?? true` is `false`, so a user's explicit "off" setting survives.
- `?.` also works for calls (`fn?.()`) and indexes (`obj?.[key]`).
- Short-circuit means the rest of the expression is not evaluated, so `hits++` never runs.
- `NaN` is falsy but not nullish: `NaN ?? 5` is `NaN`.

## What to say in the interview
"Use `??` when you want a default only for missing values. `||` treats `0`, empty string and `false` as missing, which is a classic bug for counts and flags. Optional chaining gives me safe property access and stops evaluating the rest of the chain."

## Common mistakes
- Using `||` for defaults of numbers or booleans.
- Thinking `?.` also guards against a non-function being called.
- Mixing `??` with `||` without parentheses (this is a SyntaxError).

## Common follow-up questions
- What is `??=` and when would you use it?
- What is the difference between `?.` and a try/catch?
