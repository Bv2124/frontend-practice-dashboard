# [] + [], [] + {}, {} + []

**The `+` operator first converts both sides to primitives. If either result is a string, it concatenates; otherwise it adds numbers.**
Objects and arrays turn into strings through `toString()`.

## Analogy
`+` is a **bouncer with two doors**: if anyone shows up as text, everybody is treated as text (glue together). Otherwise everybody is a number (add).

## Output
```
1. [] + []: string:""
2. [] + {}: string:"[object Object]"
3. {} + []: string:"[object Object]"
4. eval statement: number:0
5. [1,2] + [3]: string:"1,23"
6. [] + 1: string:"1"
7. [] - 1: number:-1
8. +[] and +{}: number:0 number:NaN
```

## Key points
- `[]` becomes `""` and `{}` becomes `"[object Object]"` when converted to a primitive.
- `[] + []` is `"" + ""`, which is the empty string.
- `[] + {}` is `"" + "[object Object]"`.
- `{} + []` as part of an expression is the same as `[] + {}`. At the start of a statement, `{}` is parsed as an empty **block**, so what remains is `+[]`, which is `0`.
- `-`, `*`, `/` have no string meaning, so both sides become numbers: `[] - 1` is `-1`.

## What to say in the interview
"Plus converts operands to primitives; arrays go through join and objects through toString. If either side is then a string it concatenates. That is why `[] + {}` is the string `[object Object]`. The famous `{} + []` giving 0 is a parsing quirk: a leading curly brace is a block, not an object."

## Common mistakes
- Memorising results instead of the rule (ToPrimitive, then string vs number).
- Thinking `{} + []` is `0` everywhere. It is only 0 when `{}` is read as a block.
- Forgetting that `+` and `-` behave differently with strings.

## Common follow-up questions
- What is `[1,2] + [3]`?
- What is `[] == ![]` and why?
- How does `valueOf` and `Symbol.toPrimitive` change the result of `+`?
