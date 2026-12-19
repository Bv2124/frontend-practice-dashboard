# Modules: import type, export and enums vs unions

**`export` and `import` share code between files; `import type` imports something that exists only for the compiler. An `enum` is a real runtime object of named constants, while a union of literals is a type only.** `as const` turns an array into a readonly tuple so you can derive a union from it.

## Analogy
Modules are **rooms with a window**: only what you `export` is visible from the next room. `import type` is looking at the **blueprint** (it costs nothing and vanishes when the building is done); a normal `import` carries a real **tool** into your room. An enum is a labelled **key rack** you must really install; a union is just a **sticky note** saying which keys are allowed.

## Key points
- `export` makes a name available; `import { x } from "./file"` brings it in.
- `import type { User } from "./types"` is erased at compile time: no runtime import, no circular-import risk, and it makes intent clear.
- `as const` makes `["a", "b"]` a `readonly ["a", "b"]`; `(typeof ARR)[number]` is the union of its items, so list and type never drift apart.
- A string `enum` (`Status.Active = "ACTIVE"`) exists at runtime and the raw string `"ACTIVE"` is not assignable to it.
- A union of literals has no runtime footprint and accepts the plain string; numeric enums also allow reverse mapping.
- Many teams prefer `as const` objects/arrays and unions over enums; use an enum when a runtime object of names is useful or the codebase already uses them.

## Syntax cheat sheet
| Syntax | Why |
|---|---|
| `import type { User } from "./types";` | Type-only import, erased at runtime. |
| `import { APP_NAME } from "./types";` | Normal import for a real value. |
| `export const ROLES = ["admin", "editor", "viewer"] as const;` | Readonly tuple of literals. |
| `export type Role = (typeof ROLES)[number];` | Derive the union from the array: one source of truth. |
| `export enum Status { Active = "ACTIVE", Inactive = "INACTIVE" }` | String enum, real object at runtime. |
| `export type Priority = "low" \| "medium" \| "high";` | Lightweight alternative to an enum. |

## What to say in the interview
"I use `import type` for types so they are erased and cannot create runtime cycles. For a fixed set of values I prefer `as const` plus a derived union, because it has no runtime cost and the list and the type come from one place. I reach for an enum when I need a runtime object of named constants or the codebase already uses them."

## Common mistakes
- Retyping a list of values as a union by hand, so the two drift apart.
- Passing the raw string to a string enum parameter (`statusLabel("ACTIVE")` is an error).
- Using `const enum` with tools that compile file by file (it breaks).
- Forgetting `export`, then wondering why the other file cannot see the name.

## Common follow-up questions
- What does `verbatimModuleSyntax` change about `import type`?
- Numeric enums vs string enums: what is reverse mapping?
- What is the difference between a named export and a default export?
