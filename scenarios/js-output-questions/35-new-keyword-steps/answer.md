# new keyword steps

**`new Fn(...)` creates an object linked to `Fn.prototype`, runs `Fn` with `this` bound to it, and returns it.** The one exception: if `Fn` returns an object, that object is returned instead.

## Analogy
`new` is a **factory assembly line**: it builds an empty product stamped with the factory's blueprint (the prototype), hands it to the workers (the constructor) to fill in, and ships it, unless a worker swaps in a completely different product.

## Output
```
A. this is a Person: true
1. hi Ada true
2. { b: 2 }
3. ReturnsPrimitive { a: 1 }
4. TypeError
A. this is a Person: true
5. Person { name: 'Bob' } true hi Bob
```

## Key points
1. Create a new empty object.
2. Set its prototype to `Constructor.prototype`.
3. Call the constructor with `this` pointing at the new object.
4. If the constructor returns an object, use it; otherwise use the new object.
- Returning a primitive (`return 42`) is ignored.
- Without `new` in strict mode `this` is `undefined`, so `this.x = 1` throws a `TypeError`. In sloppy mode it would write onto the global object.
- You can reproduce `new` in 3 lines with `Object.create`, `apply` and a type check.
- Methods put on `Constructor.prototype` are shared by all instances.

## What to say in the interview
"`new` makes an object, links its prototype to the constructor's prototype, runs the constructor with `this` set to it, and returns it, unless the constructor returns an object. I can show that with an `Object.create` plus `apply` version."

## Common mistakes
- Forgetting `new` and polluting the global object (sloppy mode).
- Expecting `return 42` from a constructor to change the result.
- Defining methods inside the constructor for every instance (memory waste).

## Common follow-up questions
- What does an ES6 class add on top of this?
- How does `instanceof` use the prototype chain?
