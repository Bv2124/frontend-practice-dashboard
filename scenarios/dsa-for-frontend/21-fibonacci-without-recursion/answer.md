# Fibonacci without recursion

**Fibonacci built with a loop keeps only the last two numbers, so it runs in O(n) time and O(1) space.** The naive recursive version recomputes the same values again and again and takes O(2^n).

## Analogy
Climbing stairs while remembering only the **last two steps** you stood on. You do not need a diary of every step to know the next one.

## Key points
- Two variables (`prev`, `curr`) are enough: the next value is `prev + curr`.
- Naive recursion: `fib(n) = fib(n-1) + fib(n-2)` makes about 2^n calls and can overflow the call stack.
- Memoized recursion is O(n) time but also O(n) space (cache + call stack).
- Numbers are exact only up to `F(78)` as plain `Number` (`Number.MAX_SAFE_INTEGER`). Use `BigInt` beyond that.
- Validate input: negative or decimal `n` has no meaning here.

## What to say in the interview
"The recursive definition is elegant but exponential because it recomputes subproblems. Each value only depends on the previous two, so I keep two variables and loop n times: O(n) time, O(1) space. If n can be huge I would switch to BigInt, or use fast doubling for O(log n)."

## Common mistakes
- Returning `curr` after the loop and being off by one for `n = 0` (start from `prev = 0`, return `prev`).
- Building a full array when only the last two values are needed.
- Forgetting that large `n` loses precision with `Number`.

## Common follow-up questions
- Why is naive recursion O(2^n)?
- How does fast doubling reach O(log n)?
- How would you handle `n = 1000`? (BigInt)
