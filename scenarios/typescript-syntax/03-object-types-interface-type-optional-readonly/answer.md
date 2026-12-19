# Object types: interface, type, optional, readonly

**An object type lists the properties an object must have and their types, written with `interface` or `type`.** TypeScript then checks every object literal and every property access against that shape.

## Analogy
An object type is a **form template**: it lists the boxes (`name`, `email`...), which are required, which are optional (`?`) and which are written in permanent ink (`readonly`). A nested type is a form with a smaller form attached (the address section).

## Key points
- `interface User { ... }` and `type User = { ... }` both describe an object shape; for plain objects they behave almost the same.
- `interface` can be **extended** (`extends`) and merged by re-declaring it; `type` can also name unions, tuples and primitives and combines with `&`.
- `email?: string` means the property may be missing; its type is `string | undefined`.
- `readonly createdAt: string` blocks reassignment at compile time only; there is no runtime effect.
- Nested objects are just other types used as property types.
- Object literals are checked for **excess properties**: extra keys are errors.

## Syntax cheat sheet
| Syntax | Why |
|---|---|
| `type Address = { city: string; country: string };` | Alias for an object shape. |
| `interface User { id: number; name: string }` | Interface: the usual choice for object shapes. |
| `email?: string;` | Optional property. |
| `readonly createdAt: string;` | Cannot be reassigned after creation. |
| `address: Address;` | Nested object type. |
| `interface Admin extends User { level: number }` | Reuse and add members. |

## What to say in the interview
"I use an `interface` for object shapes that might be extended, and a `type` alias when I need unions, tuples or mapped types. I mark optional fields with `?` and anything that must not change with `readonly`. Both are erased at compile time, so they cost nothing at runtime, and they make excess or missing properties compile errors."

## Common mistakes
- Treating `readonly` as runtime protection (it is only checked by the compiler).
- Making everything optional instead of modelling the real shape.
- Forgetting that `email?: string` can be `undefined` and calling `email.length` without a check.
- Putting a type annotation on every nested literal instead of naming the nested type.

## Common follow-up questions
- When must you use `type` instead of `interface`?
- What is declaration merging?
- How do `Readonly<T>` and `Partial<T>` relate to `readonly` and `?`?
