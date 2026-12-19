# sum(1)(2)(3)()

Write `sum` so that you can chain calls and finish with an **empty call** to get the total.

## Requirements
- `sum(a)` returns a function. Calling that function with a number adds it and returns another function.
- Calling it with **no argument** returns the total.
- Different chains are independent (no shared global total).
- `sum()` with no argument at all returns `0`.
- Bonus: allow several numbers per call, `sum(1, 2)(3)()`.

## Examples

| Call | Result |
|---|---|
| `sum(1)(2)(3)()` | `6` |
| `sum(5)()` | `5` |
| `sum()` | `0` |
| `sum(1, 2)(3, 4)()` | `10` |
| `sum(-1)(1)()` | `0` |
| `const a = sum(1); a(2)(); a(10)()` | `3` then `11` (calls do not change `a`) |
