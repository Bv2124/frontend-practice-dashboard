# deepClone (circular safe)

**A deep clone copies an object and everything nested inside it.** Nothing in the copy shares a reference with the original.

## Analogy
**Photocopying a whole binder**, not just its cover. If page 3 says "see page 1", the copy must say "see page 1 of the NEW binder".

## Key points
- Recursion: clone every child with the same function.
- `WeakMap(original -> clone)` solves two problems: circular references (no infinite loop) and shared references (one object cloned once).
- **Register the clone in the map before cloning its children.** Otherwise a cycle is reached before the clone is known.
- Special types need their own constructor: `Date`, `RegExp`, `Map`, `Set`.
- `Object.create(Object.getPrototypeOf(x))` keeps the prototype of class instances.
- `Reflect.ownKeys` (or `Object.keys` + `getOwnPropertySymbols`) copies symbol keys too.
- `JSON.parse(JSON.stringify(x))` loses `undefined`, functions, `Date` (turns into string), `Map`/`Set`, and throws on cycles.
- Modern answer: `structuredClone(x)` handles cycles, Date, Map, Set, but not functions or class prototypes.

## What to say in the interview
"I return primitives and functions directly. For objects I check a WeakMap first, so circular and shared references reuse the clone. Then I create the right empty container (Date, Map, Set, array or object with the same prototype), store it in the map, and only then clone the children recursively. In production I would reach for `structuredClone` unless I need functions or prototypes."

## Common mistakes
- Registering the clone after cloning the children (still loops forever on cycles).
- Using `JSON.stringify` and losing data silently.
- Treating `typeof null === "object"` as an object.
- Forgetting arrays (`Array.isArray`) so they become plain objects.
- Cloning only own string keys and forgetting symbols.

## Common follow-up questions
- `structuredClone` limits?
- Why `WeakMap`?
- How to handle getters, setters and non enumerable properties?
