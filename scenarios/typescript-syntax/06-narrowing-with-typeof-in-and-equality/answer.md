# Narrowing with typeof, in and equality

**Narrowing is when TypeScript uses a runtime check (`typeof`, `in`, `=== null`, truthiness) to work out a more specific type inside a branch.** It is how you safely use a value whose type is a union.

## Analogy
A union is a **sealed parcel** that could be a book or a toy. You cannot "read" it until you open it and look. `typeof` / `in` / `=== null` are the moment you open the parcel; inside that `if`, TypeScript knows what is in your hands.

## Key points
- `typeof x === "string" | "number" | "boolean" | ...` narrows primitives.
- `x === null` / `x == null` narrows away `null` (and `undefined` with `==`).
- `"prop" in obj` narrows unions of object types by property name.
- Truthiness (`if (x)`) removes `undefined`, `null`, `""`, `0`, `false`: careful with numbers.
- Early `return` narrows the rest of the function: after `if (x === null) return;`, `x` is not null.
- `instanceof` and `Array.isArray` are two more narrowing tools (not needed here).

## Syntax cheat sheet
| Syntax | Why |
|---|---|
| `if (typeof v === "string") { v.toUpperCase() }` | Narrows to `string`. |
| `if (text === null) return "(nothing)";` | After this, `text` is `string`. |
| `if ("swim" in pet) { pet.swim() }` | Narrows `Fish \| Bird` to `Fish`. |
| `if (name) { ... } else { ... }` | Truthiness removes `undefined` and `""`. |

## What to say in the interview
"With a union I narrow before I use a member. I pick the narrowing that matches the data: `typeof` for primitives, equality for `null`, `in` for object unions. I use an early return so the rest of the function sees the narrowed type, and I avoid truthiness on numbers because `0` is a valid value."

## Common mistakes
- Using truthiness on a number or string that can legitimately be `0` or `""`.
- Casting (`v as string`) instead of narrowing; a cast hides the bug instead of checking it.
- Forgetting that `typeof null` is `"object"`.
- Expecting narrowing to persist through a callback that captures a `let` variable.

## Common follow-up questions
- What is a user-defined type guard (`function isFish(p): p is Fish`)?
- How do discriminated unions make narrowing easier?
- What does the `never` type have to do with exhaustive checks?
