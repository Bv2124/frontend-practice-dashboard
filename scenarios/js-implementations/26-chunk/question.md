# chunk

Implement `chunk(array, size)` that splits an array into groups of length `size`. The last group may be smaller.

## Requirements
- `size` defaults to `1`.
- If `size` is not a positive integer, throw a `RangeError`.
- Do not modify the input array.
- An empty array returns `[]`.

## Examples

| Call | Result |
|---|---|
| `chunk([1, 2, 3, 4, 5], 2)` | `[[1, 2], [3, 4], [5]]` |
| `chunk([1, 2, 3], 3)` | `[[1, 2, 3]]` |
| `chunk([1, 2, 3], 10)` | `[[1, 2, 3]]` |
| `chunk([], 2)` | `[]` |
| `chunk([1, 2, 3])` | `[[1], [2], [3]]` |
| `chunk([1, 2], 0)` | throws `RangeError` |
