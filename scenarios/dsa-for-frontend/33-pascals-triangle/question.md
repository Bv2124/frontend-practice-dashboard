# Pascal's triangle

In Pascal's triangle each number is the sum of the two numbers directly above it. The edges are all `1`.

```
        1
      1   1
    1   2   1
  1   3   3   1
1   4   6   4   1
```

## Requirements

1. `pascalTriangle(numRows)` returns the first `numRows` rows as an array of arrays. `numRows = 0` returns `[]`.
2. `getRow(rowIndex)` returns only the row at the 0 based index `rowIndex` using **O(rowIndex) extra space** (one array).
3. Throw a `RangeError` for negative or non integer inputs.
4. Expected complexity: **O(numRows^2) time** for the triangle, O(k^2) time and O(k) space for `getRow(k)`.

## Examples

| Call | Result |
|---|---|
| `pascalTriangle(1)` | `[[1]]` |
| `pascalTriangle(5)` | `[[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]]` |
| `pascalTriangle(0)` | `[]` |
| `getRow(0)` | `[1]` |
| `getRow(4)` | `[1, 4, 6, 4, 1]` |
| `getRow(30)[15]` | `155117520` |

Edit `index.js`. The bottom of the file prints labelled results.
