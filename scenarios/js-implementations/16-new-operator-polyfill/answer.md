# new operator polyfill

**`new` builds an object from a constructor function in four steps.** Create, link the prototype, run the constructor, return the object.

## Analogy
A **cookie cutter factory**: `new` takes a blank dough ball (empty object), stamps the cutter's shape on it (prototype link), puts on the decorations (constructor body sets properties) and hands you the cookie.

## Key points
1. Create an empty object linked to `Constructor.prototype`: `Object.create(Constructor.prototype)`.
2. Call the constructor with `this` = that object: `Constructor.apply(obj, args)`.
3. If the constructor returned an object or function, use it as the result. Primitive return values are ignored.
4. Otherwise return the new object.
- Prototype fallback: if `Constructor.prototype` is not an object, use `Object.prototype`.
- Arrow functions and methods have no `prototype` and cannot be constructors: `new (() => {})` throws `TypeError`.
- Classes cannot be called without `new`, so this polyfill is for constructor functions. `Reflect.construct(F, args)` is the built in equivalent that also supports classes and `new.target`.
- Forgetting `new` on a constructor function sets properties on the global object (sloppy mode) or throws (strict mode).

## What to say in the interview
"`new` creates an object whose prototype is the constructor's `prototype`, calls the constructor with that object as `this`, and returns it, unless the constructor explicitly returned another object. I would also check that the argument is a real constructor and throw a `TypeError` if not."

## Common mistakes
- Setting `obj.__proto__` by hand instead of `Object.create`.
- Always returning the new object (ignoring an object returned by the constructor).
- Returning primitives from the constructor result (they must be ignored).
- Forgetting the arguments (`apply(obj, args)`).
- `typeof result === "object"` without handling `null` (`typeof null === "object"`).

## Common follow-up questions
- What is `new.target`?
- What happens without `new`?
- Class vs constructor function?
