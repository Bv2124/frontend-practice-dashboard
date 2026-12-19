# instanceof polyfill

**`instanceof` checks whether a constructor's `prototype` is in an object's prototype chain.** It does not look at who "created" the object.

## Analogy
A **family tree**: `x instanceof Person` asks "is Person somewhere among x's ancestors?" You climb from parent to grandparent until you find it or run out of ancestors.

## Key points
- Every object has a hidden link to its prototype: `Object.getPrototypeOf(obj)`. The chain ends at `null`.
- Algorithm: `proto = getPrototypeOf(obj)`; loop: if `proto === Constructor.prototype` return `true`; `proto = getPrototypeOf(proto)`; stop at `null` and return `false`.
- Primitives return `false` (they are not objects). `typeof` check: object or function only, and not `null`.
- Right side must be callable, otherwise `TypeError`. `Constructor.prototype` must be an object, otherwise `TypeError`.
- `Symbol.hasInstance` (a static method) lets a class customise `instanceof`. The default one on `Function.prototype` is what runs the chain walk.
- The check uses the **current** `Constructor.prototype`. If it is reassigned later, older objects stop being instances.
- Objects from another realm (iframe) have a different `Array.prototype`, so `x instanceof Array` can be false. Use `Array.isArray`.
- Complexity: O(d), d = depth of the prototype chain.

## What to say in the interview
"`instanceof` takes the prototype of the left side and walks up the chain with `Object.getPrototypeOf`, comparing every link with `Constructor.prototype`. It returns true on a match and false when it reaches null. Primitives are false, and I throw a TypeError when the right side is not a function with an object prototype."

## Common mistakes
- Using `obj.__proto__` (works, but is a legacy accessor).
- Comparing only the first prototype and not walking the whole chain.
- Not handling primitives (`Object.getPrototypeOf(5)` works, so you would return wrong answers).
- Forgetting `null` as the end of the chain (infinite loop).
- Confusing `prototype` (on functions) with the prototype link of an object.

## Common follow-up questions
- What does `Symbol.hasInstance` do?
- Why does `instanceof` fail across iframes?
- `__proto__` vs `prototype` vs `Object.getPrototypeOf`?
