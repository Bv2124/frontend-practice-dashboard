# Matrix transpose and rotate

A matrix is an array of equal length rows: `[[1, 2, 3], [4, 5, 6]]` has 2 rows and 3 columns.

## Requirements

1. `transpose(matrix)` returns a **new** matrix where rows become columns (works for any `rows x cols` size).
2. `rotateClockwise(matrix)` returns a new matrix rotated 90 degrees clockwise (any rectangle).
3. `rotateCounterClockwise(matrix)` returns a new matrix rotated 90 degrees counter clockwise.
4. `rotateInPlace(matrix)` rotates a **square** `n x n` matrix 90 degrees clockwise **in place** (O(1) extra space) and returns the same matrix.
5. An empty matrix `[]` returns `[]`.
6. Expected complexity: **O(rows * cols) time**. New matrix versions use O(rows * cols) space, the in place version O(1).

## Examples

| Call | Result |
|---|---|
| `transpose([[1, 2, 3], [4, 5, 6]])` | `[[1, 4], [2, 5], [3, 6]]` |
| `rotateClockwise([[1, 2], [3, 4]])` | `[[3, 1], [4, 2]]` |
| `rotateClockwise([[1, 2, 3], [4, 5, 6]])` | `[[4, 1], [5, 2], [6, 3]]` |
| `rotateCounterClockwise([[1, 2], [3, 4]])` | `[[2, 4], [1, 3]]` |
| `rotateInPlace([[1, 2, 3], [4, 5, 6], [7, 8, 9]])` | `[[7, 4, 1], [8, 5, 2], [9, 6, 3]]` |
| `transpose([])` | `[]` |

Edit `index.js`. The bottom of the file prints labelled results.
