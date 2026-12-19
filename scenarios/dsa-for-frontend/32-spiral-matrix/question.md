# Spiral matrix

Given a `rows x cols` matrix, return all its elements in **spiral order**: start at the top left, go right, then down, then left, then up, and keep spiralling inwards.

## Requirements

1. `spiralOrder(matrix)` returns a flat array of all elements in spiral order.
2. The matrix can be any rectangle: one row, one column, wider than tall, taller than wide.
3. An empty matrix `[]` (or `[[]]`) returns `[]`.
4. Every element must appear exactly once (watch the middle row or column of odd sizes).
5. Do not mutate the input.
6. Expected complexity: **O(rows * cols) time, O(1) extra space** (besides the output).

## Examples

| Input | Result |
|---|---|
| `[[1, 2, 3], [4, 5, 6], [7, 8, 9]]` | `[1, 2, 3, 6, 9, 8, 7, 4, 5]` |
| `[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]` | `[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]` |
| `[[1, 2, 3]]` | `[1, 2, 3]` |
| `[[1], [2], [3]]` | `[1, 2, 3]` |
| `[[7]]` | `[7]` |
| `[]` | `[]` |

Edit `index.js`. The bottom of the file prints labelled results.
