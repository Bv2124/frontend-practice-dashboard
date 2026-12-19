# Custom comparator sort of objects

Build a small, reusable sorter for an array of objects, like the one behind a sortable data table.

## Requirements

1. `sortBy(items, rules)` returns a **new sorted array** and never changes `items`.
2. `rules` is an array of `{ key, dir }`. `key` is a property name or a dot path (`"address.city"`). `dir` is `"asc"` (default) or `"desc"`.
3. Rules are applied in order: the first rule decides; only when two items tie on it does the second rule decide, and so on.
4. Numbers compare numerically, strings with `localeCompare` (so `"apple"` comes before `"Banana"`), and dates (`Date` objects) by time.
5. Items whose value is `undefined` or `null` always go to the **end**, for both `asc` and `desc`.
6. The sort must be **stable**: items that tie on every rule keep their original order.
7. Also export `compareValues(a, b)` (returns a negative number, 0 or a positive number) and use it inside `sortBy`.
8. An empty `rules` array returns a copy in the original order.

## Example data

```js
const people = [
  { id: 1, name: "Carol", age: 30, address: { city: "Oslo" } },
  { id: 2, name: "alice", age: 25, address: { city: "Rome" } },
  { id: 3, name: "Bob", age: 30, address: { city: "Athens" } },
  { id: 4, name: "Dave", address: { city: "Oslo" } },        // no age
  { id: 5, name: "Eve", age: 25, address: { city: "Lima" } },
];
```

## Examples (ids shown)

| Call | Result |
|---|---|
| `sortBy(people, [{ key: "age" }])` | `[2, 5, 1, 3, 4]` |
| `sortBy(people, [{ key: "age", dir: "desc" }])` | `[1, 3, 2, 5, 4]` (Dave still last) |
| `sortBy(people, [{ key: "age", dir: "desc" }, { key: "name" }])` | `[3, 1, 2, 5, 4]` |
| `sortBy(people, [{ key: "name" }])` | `[2, 3, 1, 4, 5]` |
| `sortBy(people, [{ key: "address.city" }, { key: "id", dir: "desc" }])` | `[3, 5, 4, 1, 2]` |
| `sortBy(people, [])` | `[1, 2, 3, 4, 5]` |

Edit `index.js`. The bottom of the file prints labelled results.
