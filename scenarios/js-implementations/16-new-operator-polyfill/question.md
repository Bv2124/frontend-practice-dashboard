# new operator polyfill

Write `myNew(Constructor, ...args)` that does the same as `new Constructor(...args)` for **constructor functions** (the ES5 way of writing "classes").

## Requirements

1. Create a new object whose prototype is `Constructor.prototype`, so `obj instanceof Constructor` is `true` and prototype methods work.
2. Run `Constructor` with `this` set to the new object and the given arguments.
3. If the constructor **returns an object or a function**, return that value instead of the new object.
4. If it returns a primitive (or nothing), return the new object.
5. If `Constructor.prototype` is not an object, fall back to `Object.prototype`.
6. Throw a `TypeError` if `Constructor` is not a constructor (not a function, or an arrow function / method without `prototype`).

## Examples

```js
function Person(name) {
  this.name = name;
}
Person.prototype.hello = function () {
  return "Hi " + this.name;
};
```

| Call | Result |
|---|---|
| `myNew(Person, "Ana")` | `Person { name: "Ana" }`, `.hello()` gives `"Hi Ana"` |
| `myNew(Person, "Ana") instanceof Person` | `true` |
| constructor with `return { custom: true }` | `{ custom: true }` |
| constructor with `return 42` | the new object (42 is ignored) |
| `myNew(() => {})` | throws `TypeError` |

Edit `index.js`. The demo at the bottom prints labelled results.
