# Getters and setters

**A getter (`get x()`) runs a function when you read `obj.x`, and a setter (`set x(v)`) runs a function when you assign `obj.x = v`.**
To callers they look like normal properties, but the value is computed.

## Analogy
A **vending machine button**: you press (read or assign) and the machine runs a hidden procedure. You never touch the shelves directly.

## Output
```
1. get: Ada Lovelace
2. after set: Grace | Hopper
3. keys: first,last,fullName
4. JSON: {"first":"Grace","last":"Hopper","fullName":"Grace Hopper"}
5. descriptor: get,set,enumerable,configurable
6. getter only: 42
7. celsius: 100 | fahrenheit: 212
8. own keys: 0 | on prototype: true
9. TypeError: number expected
10. TypeError: Cannot set property celsius of #<Temperature> which has only a getter
```

## Key points
- An accessor property has `get` and/or `set` functions instead of a `value`.
- In an object literal accessors are own, enumerable properties: they appear in `Object.keys` and `JSON.stringify` (using the getter's value).
- In a class, accessors live on the prototype, so they are not own keys of the instance.
- A property with only a getter ignores writes in sloppy mode and throws `TypeError` in strict mode (and in classes).
- Setters are a good place for validation and keeping derived data in sync.
- Getters are recomputed on every read; do not hide heavy work in them without caching.

## What to say in the interview
"Getters and setters let me expose a computed or validated property with plain property syntax. They are accessor properties, not data properties: no value is stored on them, and in a class they live on the prototype. I use them for derived values and validation, not for heavy computation."

## Common mistakes
- Writing to a getter-only property and not noticing that nothing happened.
- Using the same name for the backing field and the accessor (`this.x = v` inside `set x` causes infinite recursion).
- Doing expensive work in a getter that is read in a loop.

## Common follow-up questions
- What does `Object.getOwnPropertyDescriptor` return for an accessor?
- How would you cache the result of an expensive getter?
- How do getters and setters interact with `Object.defineProperty`?
