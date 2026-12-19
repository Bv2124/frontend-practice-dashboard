# Enum vs union of literals

You need a `Role` that can be `"admin"`, `"editor"` or `"viewer"`.
There are three common ways to model it. Implement all three and observe the differences.

## Part 1: string enum
`enum RoleEnum { Admin = "admin", Editor = "editor", Viewer = "viewer" }`

## Part 2: union of literals
`type RoleUnion = "admin" | "editor" | "viewer"`

## Part 3: `as const` object plus derived type
One object is the source of truth. The type is **derived** from it, and you can also loop over the values at runtime.

## Tasks

| # | Task | Expected |
|---|---|---|
| 1 | `canEdit(role: RoleUnion)` returns true for `"admin"` and `"editor"`. | `canEdit("viewer")` is `false` |
| 2 | `ROLE` object with `as const`, plus `type Role = ...` derived from it. | `Role` is `"admin" \| "editor" \| "viewer"` |
| 3 | `allRoles()` returns every role value as an array (runtime list). | `["admin", "editor", "viewer"]` |
| 4 | Print a **numeric** enum and look at the keys it creates. | both names and numbers appear |
| 5 | Show that a string enum does not accept the plain string. | compile error |

Press **Run** to see the output and **Check types** to run `tsc --noEmit`.
