# Factorial

**`n!` is the product `1 * 2 * ... * n`, with `0! = 1`.** A loop computes it in O(n) time and O(1) space; recursion also works but uses O(n) call stack.

## Analogy
Stacking boxes: each new step multiplies the pile you already have by the next number. Zero steps still leaves you with one (empty) pile, which is why `0! = 1`.

## Key points
- Start the accumulator at `1`, not `0` (anything times 0 is 0).
- `0!` and `1!` are both `1`: the loop simply does not multiply.
- `Number` is exact only up to `Number.MAX_SAFE_INTEGER`. Factorials grow faster than that: `21!` is already not exact, and `171!` becomes `Infinity`.
- `BigInt` has no upper limit (memory only) but cannot be mixed with `Number` in arithmetic: convert with `BigInt(i)`.
- A recursive version `n * factorial(n - 1)` is fine for small n, but very large n can overflow the stack.

## What to say in the interview
"I validate the input, start a result at 1 and multiply by 2 up to n, so zero and one fall out naturally. It is O(n) time and O(1) space. For results above 20! I would return a BigInt, because plain numbers lose precision."

## Common mistakes
- Starting the accumulator at 0.
- Forgetting the negative case (no factorial exists for it).
- Mixing `BigInt` and `Number` (`TypeError: Cannot mix BigInt and other types`).

## Common follow-up questions
- Recursive version and its stack limit?
- Trailing zeros of n! (count factors of 5)?
- How do permutations relate to factorial?
