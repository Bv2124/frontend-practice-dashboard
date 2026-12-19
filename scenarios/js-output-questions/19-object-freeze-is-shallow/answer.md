# Object.freeze is shallow

**`Object.freeze` makes an object's own properties read-only and blocks adding or deleting, but only at the first level: nested objects stay fully mutable.**
In sloppy mode blocked writes are silently ignored; in strict mode they throw.

## Analogy
Freezing the **outer box of a filing cabinet**: you cannot add or remove drawers, but the papers inside each drawer can still be changed.

## Output
```
1. top level: 80 undefined
2. nested: remote 1,2
3. frozen? true false
4. TypeError: Cannot assign to read only property 'port' of object '#<Object>'
5. TypeError: Cannot add property 1, object is not extensible
6. deep frozen host: localhost
```

## Key points
- Writes to a frozen object are ignored silently in sloppy mode and throw `TypeError` in strict mode (and in modules / classes).
- `config.db.host = ...` works because `db` is a separate object that is not frozen.
- `Object.isFrozen(config)` is true but `Object.isFrozen(config.db)` is false.
- Array methods that mutate (`push`) throw on a frozen array even in sloppy mode.
- To freeze deeply, recurse over the values (`deepFreeze`).
- `const` only prevents reassigning the variable; `freeze` prevents changing the object.

## What to say in the interview
"`Object.freeze` is shallow. The top level cannot be changed, but nested objects can, so for a deeply immutable config I recursively freeze or use an immutable library. And blocked writes are silent unless the code runs in strict mode."

## Common mistakes
- Assuming `freeze` protects nested objects.
- Relying on the silent failure in sloppy mode and missing bugs (use strict mode).
- Confusing `const` with `Object.freeze`.

## Common follow-up questions
- Write a `deepFreeze` function.
- What is the difference between `Object.freeze`, `Object.seal` and `Object.preventExtensions`?
- Does freezing hurt performance? How do libraries like Immer help?
