# flatten object

Implement `flattenObject(obj, separator = ".")`. It turns a nested object into a **single level** object whose keys are the paths to each value.

## Requirements

1. Nested plain objects and arrays are opened. Keys are joined with `separator`.
2. Array items use their index as key (`list.0`, `list.1`).
3. Leaves (numbers, strings, booleans, `null`, `undefined`, `Date`, functions...) are copied as they are.
4. **Empty** objects and arrays are kept as leaves (`{}` or `[]`) so that no key is lost.
5. Do not modify the input.
6. The separator can be changed: `flattenObject(obj, "_")`.
7. An empty input returns an empty object.

## Examples

```js
flattenObject({
  a: 1,
  b: { c: 2, d: { e: 3 } },
  list: [10, { x: 1 }],
  empty: {},
});
```

returns

```js
{
  a: 1,
  "b.c": 2,
  "b.d.e": 3,
  "list.0": 10,
  "list.1.x": 1,
  empty: {},
}
```

| Call | Result |
|---|---|
| `flattenObject({ a: { b: 1 } }, "_")` | `{ a_b: 1 }` |
| `flattenObject({})` | `{}` |
| `flattenObject({ d: new Date(0) })` | `{ d: <the same Date> }` |

Edit `index.js`. The demo at the bottom prints labelled results.
