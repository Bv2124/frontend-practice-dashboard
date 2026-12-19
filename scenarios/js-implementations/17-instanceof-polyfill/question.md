# instanceof polyfill

Write `myInstanceOf(object, Constructor)` that gives the same answer as `object instanceof Constructor`.

## Requirements

1. Return `true` if `Constructor.prototype` appears anywhere in the **prototype chain** of `object`.
2. Primitives (`5`, `"text"`, `true`, `undefined`, `null`, symbols) return `false`.
3. Throw a `TypeError` if `Constructor` is not a function.
4. Throw a `TypeError` if `Constructor.prototype` is not an object (for example an arrow function, which has no `prototype`).
5. If `Constructor` has a custom `Symbol.hasInstance` method (a **static** one, you define it yourself), use it and return its result as a boolean.
6. Use `Object.getPrototypeOf` to walk the chain. Do not use the real `instanceof`.

## Examples

| Call | Result |
|---|---|
| `myInstanceOf([], Array)` | `true` |
| `myInstanceOf([], Object)` | `true` (Array inherits from Object) |
| `myInstanceOf({}, Array)` | `false` |
| `myInstanceOf(5, Number)` | `false` (a primitive) |
| `myInstanceOf(new Dog(), Animal)` | `true` when `Dog.prototype` inherits from `Animal.prototype` |
| `myInstanceOf(Object.create(null), Object)` | `false` |
| `myInstanceOf({}, () => {})` | throws `TypeError` |

Edit `index.js`. The demo at the bottom prints labelled results.
