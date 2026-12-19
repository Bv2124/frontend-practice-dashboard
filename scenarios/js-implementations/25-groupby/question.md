# groupBy

Implement `groupBy(array, iteratee)` like lodash. It returns an object whose keys are the results of `iteratee(item)` and whose values are arrays of the items that produced that key (in original order).

## Requirements
- `iteratee` can be a **function** `(item, index) => key`, or a **string** (property name, `"age"`).
- Do not modify the input array.
- Keys become strings (object keys). Items with the same key go in the same array.
- An empty array gives `{}`.

## Examples

| Input | Output |
|---|---|
| `groupBy([6.1, 4.2, 6.3], Math.floor)` | `{ "4": [4.2], "6": [6.1, 6.3] }` |
| `groupBy(["one", "two", "three"], s => s.length)` | `{ "3": ["one", "two"], "5": ["three"] }` |
| `groupBy([{t: "a"}, {t: "b"}, {t: "a"}], "t")` | `{ a: [{t:"a"},{t:"a"}], b: [{t:"b"}] }` |
| `groupBy([], x => x)` | `{}` |
