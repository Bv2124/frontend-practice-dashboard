# Sum of digits and Armstrong number

Two small digit puzzles that interviewers use to check loops, `%` and `Math.floor`.

## Requirements

1. `sumOfDigits(n)` returns the sum of the digits of the integer `n`. The sign is ignored: `sumOfDigits(-123)` is `6`. `sumOfDigits(0)` is `0`.
2. `isArmstrong(n)` returns `true` when `n` equals the sum of its own digits, each raised to the power of the **number of digits** in `n`. Examples: `153 = 1^3 + 5^3 + 3^3`, `9474 = 9^4 + 4^4 + 7^4 + 4^4`.
3. All single digit numbers (0 to 9) are Armstrong numbers. Negative numbers and non integers return `false`.
4. `armstrongNumbersUpTo(limit)` returns every Armstrong number from 0 up to and including `limit`, in ascending order.
5. Both functions must work with plain numbers, using arithmetic (`%`, `Math.floor`) rather than only string tricks. Do not mutate anything.
6. Expected complexity: **O(d)** per number, where d is the number of digits.

## Examples

| Call | Result |
|---|---|
| `sumOfDigits(1234)` | `10` |
| `sumOfDigits(-905)` | `14` |
| `sumOfDigits(0)` | `0` |
| `isArmstrong(153)` | `true` |
| `isArmstrong(9474)` | `true` |
| `isArmstrong(123)` | `false` |
| `isArmstrong(7)` | `true` |
| `isArmstrong(-153)` | `false` |
| `isArmstrong(1.5)` | `false` |
| `armstrongNumbersUpTo(500)` | `[0,1,2,3,4,5,6,7,8,9,153,370,371,407]` |

Edit `index.js`. The bottom of the file prints labelled results.
