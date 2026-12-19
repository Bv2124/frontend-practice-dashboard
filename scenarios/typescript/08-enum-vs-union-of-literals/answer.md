# Enum vs union of literals

**An `enum` is TypeScript-only syntax that emits a real object at runtime. A union of literals is pure type information that disappears after compilation.** Most modern codebases prefer unions or an `as const` object because they add no extra runtime code and work with plain strings.

## Analogy
A union is a **list of allowed words on a form**, nothing more. An enum is that list **plus a printed rulebook** you must carry around: extra weight, and only people who carry that rulebook can fill in the form.

## Key points
| | string `enum` | union of literals | `as const` object |
|---|---|---|---|
| Runtime code | emits an object | none | the object |
| Accepts plain `"admin"` | **no** (nominal) | yes | yes |
| List of values at runtime | `Object.values` | not available | `Object.values` |
| Works with type-stripping tools (Node, esbuild isolated) | mostly, but not `const enum` | yes | yes |
| Autocomplete | yes | yes | yes |

- **Numeric enums** also create a reverse mapping (`Level[0] = "Low"`), so `Object.keys` returns both names and numbers.
- `const enum` is inlined at compile time but is problematic with `isolatedModules` and tooling.
- The `as const` pattern gives one source of truth: `type Role = typeof ROLE[keyof typeof ROLE]`.
- Use an enum when you really need a runtime object with names and you control all call sites. Otherwise prefer unions.

## What to say in the interview
"I default to a union of string literals because it costs nothing at runtime and accepts plain strings from JSON or props. When I also need the list of values at runtime, for a dropdown for example, I use an `as const` object and derive the type from it, so there is one source of truth. I avoid numeric enums because of the reverse mapping and because any number is assignable to them in older TypeScript versions."

## Common mistakes
- Using a numeric enum for something that is serialised: the numbers are fragile when someone reorders members.
- Expecting `"admin"` to be assignable to a string enum.
- Forgetting `as const`, so the object values widen to `string` and the derived type is just `string`.
- Using `const enum` in a project that compiles file by file (Babel, esbuild, Vite).

## Common follow-up questions
- What does `keyof typeof ROLE` return? (the keys: `"Admin" | "Editor" | "Viewer"`)
- How do you check at runtime that an unknown string is a valid `Role`? (a type guard over `Object.values(ROLE)`)
- How would you write an exhaustive `switch` over a union?
