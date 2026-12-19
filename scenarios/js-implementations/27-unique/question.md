# unique

Implement two functions:

1. `unique(array)` returns a new array without duplicates, keeping the **first** occurrence and the original order.
2. `uniqueBy(array, keyFn)` does the same but decides "duplicate" by `keyFn(item)`.

## Requirements
- Primitives are compared by value. `NaN` counts as a duplicate of `NaN`.
- Objects are compared by reference in `unique` (two different `{a: 1}` objects are both kept).
- Do not modify the input.
- Aim for O(n) time.

## Examples

| Call | Result |
|---|---|
| `unique([1, 2, 2, 3, 1])` | `[1, 2, 3]` |
| `unique(["a", "A", "a"])` | `["a", "A"]` |
| `unique([NaN, NaN, 0, -0])` | `[NaN, 0]` |
| `unique([1, "1"])` | `[1, "1"]` |
| `uniqueBy([{id: 1, n: "x"}, {id: 1, n: "y"}, {id: 2, n: "z"}], o => o.id)` | `[{id: 1, n: "x"}, {id: 2, n: "z"}]` |
