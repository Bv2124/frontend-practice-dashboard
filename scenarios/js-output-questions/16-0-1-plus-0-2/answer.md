# 0.1 + 0.2

**JavaScript numbers are 64-bit binary floating-point (IEEE 754), and values like 0.1 cannot be stored exactly in binary.**
Small rounding errors show up in sums: `0.1 + 0.2 = 0.30000000000000004`.

## Analogy
Writing **1/3 as 0.333** in decimal: you cannot write it exactly with finite digits, so 3 x (1/3) looks slightly off. Binary has the same problem with 0.1.

## Output
```
1. 0.1 + 0.2: 0.30000000000000004
2. equals 0.3? false
3. 0.1 * 3: 0.30000000000000004
4. 0.1 + 0.7: 0.7999999999999999
5. 0.5 + 0.25: 0.75
6. close enough: true
7. toFixed: 0.30 string
8. 1.005.toFixed(2): 1.00
9. cents: 0.3
10. max safe: 9007199254740991
11. past the limit: true
12. BigInt is exact: 9007199254740993n
```

## Key points
- `0.1` and `0.2` are stored as the closest binary approximations. Their sum is a tiny bit more than `0.3`.
- Never compare floats with `===`. Compare the difference to a tolerance such as `Number.EPSILON`.
- `toFixed(2)` returns a **string** and rounds the decimal text, so convert back with `Number(...)` if needed.
- Values that are sums of powers of two (0.5, 0.25) are exact.
- For money: use integer cents (`1999` instead of `19.99`), or a decimal library.
- Integers are exact only up to `Number.MAX_SAFE_INTEGER` (2^53 - 1). Beyond that use `BigInt`.

## What to say in the interview
"It is not a JavaScript bug. All languages using IEEE 754 doubles behave the same. I compare floats with a tolerance, round only for display, and store money as integer cents."

## Common mistakes
- Comparing floating point results with `===`.
- Using `toFixed` and then forgetting it returns a string.
- Calculating money with decimals (`19.99 * 3`).

## Common follow-up questions
- Why is `0.5 + 0.25` exact?
- How would you add prices safely in a shopping cart?
- What is `Number.MAX_SAFE_INTEGER` and what happens past it?
