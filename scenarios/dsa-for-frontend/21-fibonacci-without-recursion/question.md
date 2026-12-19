# Fibonacci without recursion

Write `fib(n)` that returns the n-th Fibonacci number **using a loop** (no recursion).

The sequence starts `0, 1, 1, 2, 3, 5, 8, ...` where `F(0) = 0`, `F(1) = 1` and `F(n) = F(n-1) + F(n-2)`.

## Requirements

1. `fib(n)` returns a number for any integer `n >= 0`.
2. Throw a `RangeError` for negative numbers and a `TypeError` for non integers (`1.5`, `"5"`, `NaN`).
3. Also write `fibSeries(count)` that returns the first `count` Fibonacci numbers as an array.
4. Expected complexity: **O(n) time, O(1) extra space** for `fib`.

## Examples

| Call | Result |
|---|---|
| `fib(0)` | `0` |
| `fib(1)` | `1` |
| `fib(10)` | `55` |
| `fib(50)` | `12586269025` |
| `fibSeries(7)` | `[0, 1, 1, 2, 3, 5, 8]` |
| `fibSeries(0)` | `[]` |
| `fib(-1)` | throws `RangeError` |

Edit `index.js`. The bottom of the file prints labelled results.
