# Prime check and primes up to N

A **prime** is an integer greater than 1 whose only divisors are 1 and itself.

## Requirements

1. `isPrime(n)` returns `true` if `n` is prime, otherwise `false`. Non integers, negatives, 0 and 1 are not prime.
2. `primesUpTo(n)` returns an ascending array of all primes `<= n`. For `n < 2` it returns `[]`.
3. `isPrime` should run in **O(sqrt n)** time (not O(n)).
4. `primesUpTo` should use the **Sieve of Eratosthenes**: **O(n log log n)** time, O(n) space.

## Examples

| Call | Result |
|---|---|
| `isPrime(1)` | `false` |
| `isPrime(2)` | `true` |
| `isPrime(97)` | `true` |
| `isPrime(100)` | `false` |
| `isPrime(1000000007)` | `true` |
| `primesUpTo(30)` | `[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]` |
| `primesUpTo(2)` | `[2]` |
| `primesUpTo(1)` | `[]` |

Edit `index.js`. The bottom of the file prints labelled results.
