# Matrix transpose and rotate

**Transpose flips a matrix over its diagonal (`[r][c]` becomes `[c][r]`); rotating 90 degrees clockwise is a transpose followed by reversing each row.** Counter clockwise reverses the rows instead.

## Analogy
Turning a **photo print** on the table: transposing is flipping it along the diagonal like a mirror; rotating adds one more flip so the picture ends up turned a quarter turn.

## Key points
- Result size is `cols x rows`, so allocate a new array with those dimensions for non square input.
- Clockwise = transpose + reverse each row. Counter clockwise = transpose + reverse the list of rows.
- Four clockwise rotations give back the original matrix: a great self check.
- In place needs a square matrix. Swap `m[i][j]` and `m[j][i]` only when `j > i`, otherwise every pair is swapped twice and nothing changes.
- Handle `[]` (no rows) before reading `matrix[0].length`.
- Never use `new Array(n).fill([])`: all rows would share the same inner array.

## What to say in the interview
"Transpose maps position [r][c] to [c][r], so I build a cols by rows matrix. A clockwise rotation is a transpose followed by reversing each row. For a square matrix I can do both in place: swap across the diagonal for j greater than i, then reverse every row. That is O(n squared) time and O(1) extra space."

## Common mistakes
- Swapping all pairs in the in place transpose (it swaps twice and undoes itself).
- Using `fill([])` or `fill(Array(n))` which shares one row object.
- Crashing on an empty matrix (`matrix[0]` is undefined).
- Mixing up clockwise and counter clockwise (reverse rows vs reverse the row order).

## Common follow-up questions
- Rotate 180 degrees?
- Rotate by k quarter turns efficiently?
- Why can't a non square matrix be rotated in place?
