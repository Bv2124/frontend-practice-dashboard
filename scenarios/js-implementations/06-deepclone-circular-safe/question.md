# deepClone (circular safe)

Implement `deepClone(value)`. It returns a **deep copy**: changing the copy never changes the original.

## Requirements

1. Primitives (and `null`, `undefined`) and functions are returned as is.
2. Arrays and plain objects are copied recursively (including symbol keys).
3. `Date`, `RegExp`, `Map` and `Set` are copied into new instances (their contents are cloned too).
4. **Circular references** must work: `a.self = a` gives a clone whose `self` points to the clone, not to `a`.
5. **Shared references** are kept: if the same object appears twice, the clone also uses one copy twice.
6. Keys with `undefined` values are kept (so `JSON.stringify` is not enough).
7. The prototype of an object is kept (a class instance stays an instance of its class).

## Examples

| Input | Result |
|---|---|
| `deepClone({ a: { b: 1 } })` | new object, `clone.a !== original.a` |
| `deepClone([1, [2, 3]])` | new nested arrays |
| `const o = {}; o.self = o; deepClone(o)` | `clone.self === clone`, `clone !== o` |
| `deepClone({ d: new Date(0) }).d` | a new `Date`, same time |
| `deepClone(new Map([["k", { x: 1 }]]))` | new Map with a cloned value |

Edit `index.js`. The demo at the bottom prints labelled results.
