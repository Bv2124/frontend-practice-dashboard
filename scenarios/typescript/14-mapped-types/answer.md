# Mapped types

**A mapped type creates a new type by iterating over a union of keys: `{ [K in keyof T]: ... }`.** It is the mechanism behind `Partial`, `Required`, `Readonly`, `Pick` and `Record`.

## Analogy
A mapped type is a **stamping machine on an assembly line**: every item (property) passes through the same stamp. The stamp may change the item's label (key remapping), its colour (the value type), or add / remove a lock (`readonly`, `?`).

## Key points
- Core form: `type Copy<T> = { [K in keyof T]: T[K] }`.
- Change the value: `{ [K in keyof T]: T[K] | null }`.
- Add modifiers: `{ readonly [K in keyof T]?: T[K] }`. Remove them with a minus: `{ -readonly [K in keyof T]-?: T[K] }`.
- **Key remapping** with `as`: rename keys (`get${Capitalize<K & string>}`) or drop them (map to `never`).
- Mapping over `keyof T` directly is **homomorphic**: it preserves the original `readonly` and `?` modifiers unless you change them.
- Mapped types are compile-time only. At runtime you still need real code (`Object.entries`) that builds the object.
- Built-ins are just mapped types: `Partial<T> = { [K in keyof T]?: T[K] }`.

## What to say in the interview
"A mapped type loops over the keys of another type and produces a new object type. I can change the value type, add or strip `readonly` and `?`, and with `as` clauses I can rename or filter keys, for example generating `getX` methods from `x` properties using template literal types. `Partial`, `Required` and `Pick` are all mapped types in the standard library."

## Common mistakes
- Forgetting `K & string` in a template literal key (keys can be `string | number | symbol`).
- Expecting a mapped type to produce any runtime code.
- Writing `{ [key: string]: T }` (an index signature) when you wanted to map over known keys.
- Losing optional modifiers by not mapping over `keyof T` directly.

## Common follow-up questions
- How would you implement `DeepPartial<T>`? (recursive conditional inside the mapped type)
- What is the difference between `Record<K, V>` and an index signature?
- How would you make a type that turns every function property into `Promise<ReturnType>`?
