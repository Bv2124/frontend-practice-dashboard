# ["1","2","3"].map(parseInt)

**`map` passes `(value, index, array)` to the callback, and `parseInt` uses the second argument as the radix.** So the index silently becomes the number base.

## Analogy
You hand a **coffee machine** (`parseInt`) a cup and also, without telling it, a button number. It presses button 1 or 2 by accident and gives you nonsense.

## Output
```
1. [ 1, NaN, NaN ]
2. [ 1, 2, 3 ]
3. [ 1, 2, 3 ]
4. [ 10, NaN, 2 ]
5. [ 1, NaN, 3 ]
6. [ 3, 3 ]
```

## Key points
- The calls are `parseInt("1", 0)`, `parseInt("2", 1)`, `parseInt("3", 2)`.
- Radix `0` is treated as base 10, so you get `1`.
- Radix `1` is invalid, so you get `NaN`.
- Radix `2` is binary and the digit `3` does not exist in binary, so `NaN`.
- `["10", "10", "10"].map(parseInt)` gives `[10, NaN, 2]`: "10" in binary is 2.
- Fixes: `.map(Number)`, `.map((s) => parseInt(s, 10))`.
- Passing a function reference is only safe if it ignores extra arguments.

## What to say in the interview
"`map` calls the callback with value, index and array. `parseInt` reads the index as the radix, so I get 1, NaN, NaN. I either wrap it with an arrow function and pass 10 explicitly, or use `Number`."

## Common mistakes
- Passing a function with optional parameters straight to `map`.
- Always omitting the radix in `parseInt`.

## Common follow-up questions
- Why does `["a","b"].map(fn)` call `fn` with 3 arguments?
- What is the difference between `Number("12px")` and `parseInt("12px")`?
