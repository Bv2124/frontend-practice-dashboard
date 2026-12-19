# Rotate array by k

**Rotating an array by k moves the last k elements to the front, keeping their order.**
Three reversals do it in place: reverse everything, then reverse each of the two parts.

## Analogy
A carousel with seats numbered 1 to 7. Turning it by 3 seats moves the last three riders to the front, nobody changes their neighbour.

## Key points
- Normalise first: `k = k % n` (a full turn changes nothing). Guard `n === 0` to avoid `% 0` giving `NaN`.
- Extra array version: `[...nums.slice(-k), ...nums.slice(0, n - k)]` is O(n) space.
- Reverse trick: reverse all, reverse `[0, k-1]`, reverse `[k, n-1]`.
- Each element is touched a constant number of times: O(n) time.
- For k = 0 or k = n nothing should change; slice(-0) is a classic trap.

## What to say in the interview
I first reduce k with modulo n, since a full rotation is a no-op. Then I reverse the whole array, reverse the first k elements and reverse the rest. That moves the last k items to the front in order, in place, in O(n) time and O(1) space. I handle empty arrays and k equal to zero up front.

## Common mistakes
- Not using `k % n` and looping huge numbers of times.
- Dividing by zero (`k % 0` is `NaN`) when the array is empty.
- Using `slice(-k)` with `k = 0`: `slice(-0)` returns the whole array, so the result is wrong.
- Rotating left when the task says right.

## Common follow-up questions
- How would you rotate LEFT by k?
- Why does the three reverses trick work? Walk through `[1,2,3,4,5]` with k = 2.
- What happens if k is negative? How would you normalise it?
- Can you do it with cyclic replacements (juggling algorithm) in O(1) space?
