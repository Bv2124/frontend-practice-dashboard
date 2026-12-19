# JSON.stringify quirks

**`JSON.stringify` only keeps data that JSON can represent, and silently drops or changes the rest.** Values like `undefined`, functions, symbols, `NaN`, `Map`, `Set` and `Date` do not survive a round trip.

## Analogy
Faxing a **3D sculpture as a flat photo**: the shape of strings and numbers arrives, but moving parts (functions), special materials (symbols, Maps) and "nothing" (undefined) are lost or flattened.

## Output
```
1. {"d":null,"e":null,"f":null,"g":"2020-01-02T03:04:05.000Z","h":[null,null,null],"i":{},"j":{},"k":0}
2. undefined undefined
3. "hi" null 42
4. TypeError
5. TypeError
6. {"custom":true}
7. {
  "a": 1,
  "b": [
    1,
    2
  ]
}
8. {"a":1,"c":3}
9. String
10. {"1":"x","b":1,"a":2}
```

## Key points
- In objects: `undefined`, functions and symbols are **omitted**. In arrays they become `null`.
- `NaN` and `Infinity` become `null`; `-0` becomes `0`.
- `Map` and `Set` become `{}` (their data is not own enumerable properties).
- `Date` has `toJSON`, so it becomes an ISO string; after `JSON.parse` it is just a string.
- `JSON.stringify(undefined)` and `JSON.stringify(() => 1)` return `undefined` (not a string).
- Circular references and `BigInt` throw a `TypeError`.
- A custom `toJSON()` method decides the output.
- The replacer array `["a","c"]` whitelists keys.
- Integer-like keys come first in an object, then the others in insertion order.

## What to say in the interview
"JSON has no undefined, functions, symbols, Map, Set, NaN or Infinity, so stringify drops them or turns them into null. Dates become strings and do not come back as dates. That is why JSON round-tripping is not a safe deep clone; I would use `structuredClone` instead."

## Common mistakes
- Using `JSON.parse(JSON.stringify(obj))` as a general deep clone.
- Forgetting that dates become strings.
- Expecting `undefined` to appear as `null` in objects.

## Common follow-up questions
- What does `structuredClone` support that JSON does not?
- How does a reviver in `JSON.parse` help restore dates?
