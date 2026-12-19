# Factorial

Write `factorial(n)` that returns `n!` (the product of all integers from 1 to n).

## Requirements

1. `factorial(n)` returns a `Number` for integer `n >= 0`. `0! = 1`.
2. Throw a `RangeError` for negative input and a `TypeError` if `n` is not an integer.
3. Also write `factorialBig(n)` that returns a `BigInt` so results stay exact for big `n`.
4. Use a loop. (You may mention the recursive version in the interview.)
5. Expected complexity: **O(n) time, O(1) extra space**.

## Examples

| Call | Result |
|---|---|
| `factorial(0)` | `1` |
| `factorial(1)` | `1` |
| `factorial(5)` | `120` |
| `factorial(10)` | `3628800` |
| `factorial(20)` | `2432902008176640000` |
| `factorialBig(25)` | `15511210043330985984000000n` |
| `factorial(-3)` | throws `RangeError` |

Edit `index.js`. The bottom of the file prints labelled results.
