# bind / call / apply polyfills

**`call`, `apply` and `bind` set `this` for a function.** `call` and `apply` run it now (arguments listed or as an array), `bind` returns a new function to run later.

## Analogy
`call` and `apply` are **borrowing a tool for one job** (you hand over the arguments one by one, or in a box). `bind` is **gluing the tool to a person**: from now on, whoever uses it works as that person.

## Key points
- Rule: `this` is the object before the dot. `obj.fn()` gives `this = obj`.
- Polyfill trick: attach `fn` to the context with a `Symbol` key, call it as a method, then delete the key. A Symbol cannot clash with existing keys.
- Always `delete` the temporary key (use `try / finally`, so a throwing function does not leave it behind).
- `null` / `undefined` context falls back to `globalThis` (sloppy mode behaviour). Primitives are boxed with `Object()`.
- `apply` takes an array: `fn(...argsArray)` inside.
- `bind` returns a closure. Arguments are joined: `[...boundArgs, ...callArgs]`.
- With `new boundFn()`, the bound `this` is ignored (`new.target` is set), and the original constructor runs.
- Arrow functions ignore all three for `this` (it is lexical).
- Limitation: the property trick fails for frozen objects. Native engines do not have this limit.

## What to say in the interview
"To call `fn` with a given `this`, I put the function on the context object under a unique Symbol key, call it as a method so the engine sets `this`, and then remove the key. `apply` is the same with an array. `bind` returns a closure that prepends the bound arguments, and when it is called with `new` it ignores the bound `this`."

## Common mistakes
- Leaving the temporary property on the object.
- Using a normal string key that can overwrite a real property.
- Forgetting to return the function result.
- Ignoring `new` for bound functions.
- Forgetting that `bind` can take partial arguments.

## Common follow-up questions
- Why do arrow functions ignore `bind`?
- Which `this` wins when you `bind` twice?
- How do you fix a lost `this` in an event handler?
