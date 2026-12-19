# bind / call / apply polyfills

Add three methods to `Function.prototype` that behave like the native ones. Do **not** use the native `call`, `apply` or `bind` inside them.

* `fn.myCall(context, ...args)`
* `fn.myApply(context, argsArray)`
* `fn.myBind(context, ...boundArgs)`

## Requirements

1. `myCall` calls `fn` with `this = context` and the given arguments. It returns the result of `fn`.
2. `myApply` is the same, but the arguments come as an array (or array like). `null` / `undefined` means no arguments. Other non array values throw a `TypeError`.
3. If `context` is `null` or `undefined`, use `globalThis`. Primitives (like `5`) are boxed (`Object(5)`).
4. The context object must not be left with extra properties after the call.
5. `myBind` returns a **new function** that calls `fn` with the bound `this` and `boundArgs` first, followed by the arguments of the later call.
6. A bound function called with `new` ignores the bound `this`: it creates an instance of the original constructor, and still uses the bound arguments.
7. Calling these methods on a non function throws a `TypeError`.

## Examples

```js
function greet(greeting, punctuation) {
  return `${greeting}, ${this.name}${punctuation}`;
}
const user = { name: "Ana" };
```

| Call | Result |
|---|---|
| `greet.myCall(user, "Hi", "!")` | `"Hi, Ana!"` |
| `greet.myApply(user, ["Hello", "?"])` | `"Hello, Ana?"` |
| `const hi = greet.myBind(user, "Hey"); hi("...")` | `"Hey, Ana..."` |
| `new (Point.myBind({ ignored: true }, 1))(2)` | a `Point` with `x = 1`, `y = 2` |

Edit `index.js`. The demo at the bottom prints labelled results.
