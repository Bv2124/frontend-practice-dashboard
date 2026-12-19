# chunk

**`chunk` cuts an array into equal sized pieces, keeping the leftover in a shorter last piece.** It is used for pagination, batching API calls and grid layouts.

## Analogy
Cutting a **chocolate bar** into pieces of 4 squares: you get as many full pieces as possible and one smaller piece at the end.

## Key points
- Step the loop by `size`: `i += size`.
- `slice(i, i + size)` copies a piece and safely stops at the array end.
- Validate `size`. A size of `0` makes `i += 0`, an infinite loop.
- O(n) time: every element is copied exactly once.
- Works with any iterable if you first convert with `Array.from`.
- Generator version (`function* chunkLazy`) yields one chunk at a time for huge data.

## What to say in the interview
"I step through the array by `size` and push `slice(i, i + size)`. `slice` clips at the end so the last chunk is naturally shorter. I validate that `size` is a positive integer, because zero would cause an infinite loop, and I never mutate the input."

## Common mistakes
- No validation of `size = 0` (infinite loop) or negative values.
- Using `splice`, which mutates the input array.
- Off by one in the loop condition, dropping the last partial chunk.
- Using `Math.floor` when computing the number of chunks instead of `Math.ceil`.

## Common follow-up questions
- Implement it as a generator.
- Split into N roughly equal parts instead of parts of size N.
- Implement `zip` or `partition` next.
