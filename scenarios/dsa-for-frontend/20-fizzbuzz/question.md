# FizzBuzz

Write `fizzBuzz(n)` that returns an array of strings for the numbers 1 to `n`:

- multiples of 3: `"Fizz"`
- multiples of 5: `"Buzz"`
- multiples of both 3 and 5: `"FizzBuzz"`
- everything else: the number as a string

## Constraints
- `n` is an integer. If `n < 1`, return an empty array.
- Return the array, do not print inside the function.

## Examples
| n | Output |
|---|---|
| `0` | `[]` |
| `1` | `["1"]` |
| `3` | `["1", "2", "Fizz"]` |
| `5` | `["1", "2", "Fizz", "4", "Buzz"]` |
| `15` | last item is `"FizzBuzz"` |

## Expected complexity
O(n) time, O(n) space for the result.
