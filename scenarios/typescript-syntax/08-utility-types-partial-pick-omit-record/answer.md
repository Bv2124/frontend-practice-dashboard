# Utility types: Partial, Pick, Omit, Record

**Utility types are built-in generic types that build a new type from an existing one: `Partial` makes properties optional, `Pick` and `Omit` select or drop keys, `Record` builds an object type from a set of keys.** They keep related types in sync with one source of truth.

## Analogy
Think of a **photocopier with filters**: the original form is `Todo`. `Partial` photocopies it with every box optional, `Pick` photocopies only some boxes, `Omit` blanks out some boxes, and `Record` prints a table with one row per allowed key.

## Key points
- `Partial<T>`: all properties optional. Perfect for update or patch payloads.
- `Pick<T, K>`: only the keys `K` (a string literal or union of literals).
- `Omit<T, K>`: all keys except `K`. Great for "create" payloads without `id`.
- `Record<K, V>`: an object type with keys `K` and values `V`; with a literal union as `K` every key is required.
- They are compile-time only and are built with mapped types.
- If `Todo` gets a new field, derived types update automatically.

## Syntax cheat sheet
| Syntax | Why |
|---|---|
| `type TodoPatch = Partial<Todo>;` | Patch: any subset of the fields. |
| `type TodoPreview = Pick<Todo, "id" \| "title">;` | Keep only some keys. |
| `type NewTodo = Omit<Todo, "id">;` | Everything except the generated `id`. |
| `type Counts = Record<Tag, number>;` | One number per tag; a missing tag is an error. |

## What to say in the interview
"I derive types rather than copying them: `Omit<Todo, 'id'>` for create payloads, `Partial<Todo>` for patches, `Pick` for list previews and `Record<Tag, number>` for lookups keyed by a union. That keeps one source of truth, and when the base type changes the compiler tells me where to update."

## Common mistakes
- Copy-pasting near-identical interfaces that drift apart.
- Using `Partial<T>` for a create payload, so required fields become optional.
- Using `Record<string, number>` when the keys are a known set (typos compile).
- Forgetting that `Omit`'s second argument is not checked against the keys of `T`.

## Common follow-up questions
- How would you implement `Partial<T>` with a mapped type (`{ [K in keyof T]?: T[K] }`)?
- What do `Required`, `Readonly`, `ReturnType` and `Parameters` do?
- What is the difference between `Exclude` and `Omit`?
