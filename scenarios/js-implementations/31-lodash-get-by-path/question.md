# lodash get by path

Implement `get(object, path, defaultValue)` like `_.get`. It reads a deep property safely and never throws on missing paths.

## Requirements
- `path` is a string using dots and brackets (`"a.b[0].c"`, `"a[0][1]"`) **or** an array of keys (`["a", "b", 0, "c"]`).
- If any step along the way is `null` or `undefined`, return `defaultValue`.
- If the resolved value is `undefined`, return `defaultValue`. Values like `null`, `0`, `""` and `false` are real values and must be returned as they are.
- Never throw, even when `object` itself is `null` or `undefined`.

## Examples

```js
const obj = { a: { b: [{ c: 3 }, { c: 0 }] }, n: null, f: false };
```

| Call | Result |
|---|---|
| `get(obj, "a.b[0].c")` | `3` |
| `get(obj, ["a", "b", 1, "c"])` | `0` |
| `get(obj, "a.x.y", "none")` | `"none"` |
| `get(obj, "n", "d")` | `null` |
| `get(obj, "f", "d")` | `false` |
| `get(null, "a", 1)` | `1` |
| `get(obj, "a.b[5].c", "?")` | `"?"` |
