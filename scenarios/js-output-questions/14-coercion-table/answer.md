# == coercion table

**`==` converts the operands to a common type before comparing, `===` never converts.**
The rules are: `null == undefined` only with each other, otherwise strings and booleans become numbers, and objects become primitives.

## Analogy
`===` asks "**same passport?**". `==` asks "same passport **after translating both to the same language**?", and the translator sometimes does surprising things.

## Output
```
1. 1 == '1' -> true
2. 0 == '' -> true
3. 0 == '0' -> true
4. '' == '0' -> false
5. null == undefined -> true
6. null == 0 -> false
7. null >= 0 -> true
8. NaN == NaN -> false
9. false == 'false' -> false
10. [] == false -> true
11. [] == ![] -> true
12. [1] == 1 -> true
13. ({}) == '[object Object]' -> true
14. 1 === '1' -> false
15. x == null for undefined -> true
```

## Key points
- `null == undefined` is `true`, and neither is `==` to anything else (so `null == 0` is `false`).
- String vs number: the string becomes a number. `""` and `"0"` both turn into `0`, but `"" == "0"` compares two strings, so it is `false` (`==` is not transitive).
- Boolean vs anything: the boolean becomes a number first (`false` is `0`, `true` is `1`).
- Object vs primitive: the object becomes a primitive. `[]` becomes `""`, then `0`, so `[] == false` is `true`.
- `NaN` is never equal to anything, including itself.
- Relational operators (`>=`) do not use `==`: `null >= 0` is `true` while `null == 0` is `false`.

## What to say in the interview
"I use `===` by default. `==` coerces: strings and booleans turn into numbers, objects into primitives, and null equals only undefined. The one case I accept is `x == null` to check for both null and undefined."

## Common mistakes
- Assuming `==` is transitive (`0 == ""`, `0 == "0"`, but `"" != "0"`).
- Thinking `null == 0` is true because `null >= 0` is true.
- Comparing with `NaN` using `==` or `===`. Use `Number.isNaN`.

## Common follow-up questions
- Why is `[] == ![]` true? Walk through the steps.
- When is `x == null` a good idea?
- What does `Object.is` do differently from `===`?
