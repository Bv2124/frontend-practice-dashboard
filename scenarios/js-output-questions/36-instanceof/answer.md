# instanceof

**`obj instanceof Fn` is `true` if `Fn.prototype` appears anywhere in the prototype chain of `obj`.** It checks the chain at the moment of the test, not how the object was created.

## Analogy
Checking a **family tree**: "is this person descended from the Smith family?" You walk up through parents and grandparents until you find a Smith, or reach the top.

## Output
```
1. true true true
2. true true object
3. false true
4. true true true
5. false
6. false
7. true false
8. false
9. TypeError
```

## Key points
- A `Dog` instance is also `instanceof Animal` and `instanceof Object` (the chain: `Dog.prototype`, `Animal.prototype`, `Object.prototype`).
- Arrays are objects: `[] instanceof Object` is `true`, while `typeof []` is `"object"`.
- Primitive `"text"` is not an instance of `String`, but `new String("text")` is.
- `Object.create(null)` has no prototype chain at all, so it is not `instanceof Object`.
- Changing `Fn.prototype` after creating an instance makes older instances fail the check.
- `Symbol.hasInstance` lets a class define its own rule.
- `null instanceof Object` is `false`; a non-callable right side throws a `TypeError`.

## What to say in the interview
"`instanceof` walks the left side's prototype chain looking for the right side's `prototype`. It does not work for primitives, it can break if the prototype is replaced, and it can be customised with `Symbol.hasInstance`."

## Common mistakes
- Using `instanceof` for primitives or for values coming from another realm (iframe).
- Replacing `Fn.prototype` after creating instances.
- Confusing it with `typeof`.

## Common follow-up questions
- How would you implement `instanceof` yourself?
- How does `Object.getPrototypeOf` relate to it?
