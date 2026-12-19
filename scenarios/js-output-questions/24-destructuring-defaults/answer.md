# Destructuring defaults

**A destructuring default applies only when the value is `undefined`.** Missing properties, missing array slots and an explicit `undefined` all count; `null`, `0`, `""` and `false` do not.

## Analogy
A default is the **spare key under the doormat**: you only reach for it when the door really has no key (`undefined`). A key that exists but is useless (`null`, `0`) is still a key.

## Output
```
1. a: 1
2. b: null
3. c: 0
4. d: 4
5. 10 null 30
6. guest (undefined)
7. guest (5)
8. lazy defaults: 2 1 1 2
```

## Key points
- `{ a = 1 } = { a: undefined }` gives `1`; `{ a = 1 } = { a: null }` gives `null`.
- `0` and `""` are kept, which is the big difference from `||`.
- Array destructuring works by position, so slots past the end are `undefined` and take the default.
- `= {}` on a parameter protects against calling the function with no argument at all.
- Default expressions are lazy: `next()` only runs when the value is `undefined`.

## What to say in the interview
"Defaults only fire for `undefined`. So `null` stays `null` and `0` stays `0`. That makes destructuring defaults safer than `||`, and the default expression is only evaluated when it is needed."

## Common mistakes
- Expecting `null` to fall back to the default.
- Forgetting `= {}` and getting `TypeError: Cannot destructure property of undefined`.
- Putting a side effect in a default and assuming it always runs.

## Common follow-up questions
- Difference between `??` and a destructuring default?
- How do you rename and default at once (`{ a: renamed = 5 }`)?
