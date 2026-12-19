# Spread shallow copy trap

**Spread (`{ ...obj }`, `[...arr]`) copies only the first level. Nested objects and arrays are copied by reference, so the copy and original share them.**

## Analogy
Photocopying a **folder of documents** by copying only the folder's index page: the pages inside are still the same physical pages.

## Output
```
1. name: Ada
2. city: Rome
3. tags: a,b
4. same address object? true
5. array of objects: 99
6. after deep clone edit: Rome | deep: Oslo
7. updated: Berlin | original: Rome
8. tags still shared? true
9. JSON clone: keep,date | string
```

## Key points
- Primitive fields (strings, numbers) are copied by value, so changing `copy.name` does not touch `original.name`.
- Object and array fields are copied as the same reference: `copy.address === original.address`.
- `Object.assign`, `Array.from`, `slice` and `concat` are also shallow.
- `structuredClone` makes a deep copy (handles Date, Map, Set, cycles; not functions).
- `JSON.parse(JSON.stringify(x))` is also deep but loses `undefined`, functions, and turns Dates into strings.
- For immutable updates, spread each level you change: `{ ...o, address: { ...o.address, city } }`.

## What to say in the interview
"Spread only copies one level deep, so nested objects are shared between the copy and the original. For a real deep copy I use `structuredClone`. For state updates I spread every level I change, which keeps the untouched branches shared safely."

## Common mistakes
- Spreading state in React and then mutating a nested field.
- Using JSON clone and losing Dates, `undefined` and functions.
- Expecting `structuredClone` to copy class methods or functions (it throws on functions).

## Common follow-up questions
- Why is a shallow copy enough for immutable updates in React?
- What types cannot be copied by `structuredClone`?
- How do libraries like Immer avoid manual nested spreading?
