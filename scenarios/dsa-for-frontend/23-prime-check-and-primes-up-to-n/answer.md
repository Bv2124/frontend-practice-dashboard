# Prime check and primes up to N

**A single number is tested by trial division up to its square root (O(sqrt n)); many primes at once come from the Sieve of Eratosthenes (O(n log log n)).** Both beat the naive "try every divisor below n".

## Analogy
The sieve is a **strainer**: pour in all numbers, and each prime you find shakes out all of its multiples. What stays in the strainer is prime.

## Key points
- Factors come in pairs `a * b = n`. One of them is always `<= sqrt(n)`, so checking up to the root is enough.
- Quick wins: `n < 2` is not prime, 2 and 3 are prime, even numbers and multiples of 3 are not. After that only test `6k - 1` and `6k + 1`.
- Sieve: mark everything as prime, then for each `p` from 2 to `sqrt(n)` that is still prime, mark `p*p, p*p+p, ...` as composite.
- Start crossing out at `p * p`: smaller multiples were already removed by smaller primes.
- Use `Uint8Array` for the flags: compact and fast.

## What to say in the interview
"For one number I try divisors up to its square root, skipping evens, which is O(sqrt n). For all primes up to N I use a sieve: mark multiples of each prime starting at p squared, which is about O(n log log n) time and O(n) space. If I need many isPrime calls I would build the sieve once and look results up."

## Common mistakes
- Looping `i < n` instead of `i * i <= n`.
- Forgetting that 0 and 1 are not prime, or returning `true` for 2 after an "even number" check that is too early.
- Starting the inner sieve loop at `2 * p` (works but wastes time).
- Using `Math.sqrt` in the loop condition each time (compute once, or use `i * i <= n`).

## Common follow-up questions
- Why does the sieve start at p squared?
- How would you find primes in a huge range [L, R]?
- Time complexity of the sieve and why it is not O(n^2)?
