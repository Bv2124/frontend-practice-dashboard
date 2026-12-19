# Partial, Pick, Omit, Record

**Utility types build new types from an existing one**, so you keep one source of truth. `Partial` makes fields optional, `Pick` and `Omit` choose fields, and `Record` builds an object type from a union of keys.

## Analogy
Think of `User` as a **master form**. `Pick` photocopies only some boxes, `Omit` blanks out some boxes, `Partial` makes every box optional ("fill in what changed"), and `Record` is a checklist with one tick box per role.

## Key points
- `Partial<T>`: every property becomes optional (`?`). Great for update/patch payloads.
- `Pick<T, K>`: keep only the keys `K`. Great for list/preview shapes.
- `Omit<T, K>`: remove the keys `K`. Great for "create" inputs where the server adds the id.
- `Record<K, V>`: an object with exactly the keys in `K`, each of type `V`. With a union of literals it forces you to cover every key.
- They compose: `Partial<Omit<User, "id">>` is "a patch that cannot touch the id".
- If `User` changes, every derived type updates with it. No drift.

## What to say in the interview
"I do not duplicate interfaces. I derive them: `Pick` for previews, `Omit` for create inputs, `Partial<Omit<..>>` for patches, and `Record` over a literal union when I want the compiler to force me to handle every case. If someone adds a role, `Record<Role, number>` fails to compile until the new role is handled."

## Common mistakes
- Copy-pasting the fields into a second interface (they drift apart).
- Using `Partial<User>` for a patch, which silently allows changing `id`.
- Using `Record<string, number>` when the keys are known: you lose the "every key is present" check.
- Forgetting that `Omit` does not check the key exists (`Omit<User, "idd">` compiles). Use `Exclude<keyof User, "idd">` or a custom `StrictOmit` if you need that.

## Common follow-up questions
- How would you write `Partial<T>` yourself? (`{ [K in keyof T]?: T[K] }`)
- What is the difference between `Omit` and `Exclude`? (`Omit` works on object keys, `Exclude` works on union members.)
- What do `Required<T>` and `Readonly<T>` do?
- When do you use `Record<string, T>` versus a `Map`?
