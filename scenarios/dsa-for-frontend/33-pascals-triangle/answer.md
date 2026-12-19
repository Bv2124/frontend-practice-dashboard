# Pascal's triangle

**Each row is built from the previous one: the edges are 1 and every inner value is the sum of the two values above it.** The numbers are also the binomial coefficients "n choose k".

## Analogy
**Water flowing down a pyramid of pegs**: each peg passes half to the left and half to the right, so the amount reaching a spot is the sum of the two spots above.

## Key points
- Row `i` (0 based) has `i + 1` values. First and last are always `1`.
- Inner value: `row[j] = prev[j - 1] + prev[j]`.
- Row `n` sums to `2^n`, and `row[k]` equals `C(n, k)`.
- To return a single row, keep one array and update it **right to left**; going left to right would overwrite values you still need.
- Rows are symmetric, so you could compute half and mirror it.
- Numbers grow fast: Number is exact up to row 56 or so, then use BigInt.

## What to say in the interview
"I build the triangle row by row. A new row starts with 1, each inner value is the sum of the two neighbours in the previous row, and it ends with 1. That is O(n squared) time. For one row I keep a single array and update it from right to left so each value still sees the old left neighbour, which uses O(k) space."

## Common mistakes
- Using `new Array(n).fill([])` for the rows (shared references).
- Updating a single row left to right (reads values already overwritten).
- Off by one: row index 0 is `[1]`, and row `i` has `i + 1` items.
- Forgetting `numRows = 0`.

## Common follow-up questions
- Relation to binomial coefficients?
- Sum of each row?
- Compute one value C(n, k) directly?
