# as const and satisfies

**`as const` makes TypeScript infer the narrowest possible type for a value; `satisfies` checks a value against a type without widening it.** Together they give you data that is validated AND precisely typed.

## Analogy
`as const` is **laminating** a document: nothing on it can change, and the exact wording is part of the document. `satisfies` is a **proofreader who ticks the checklist but hands your original back unchanged**. A type annotation, by contrast, is like photocopying onto a standard form: it is checked, but you only keep the form's generic boxes.

## Key points
- `const a = ["x", "y"]` is `string[]`. `as const` gives `readonly ["x", "y"]`.
- `(typeof a)[number]` turns a const array into a union: `"x" | "y"`. One source of truth for the runtime list and the type.
- Objects: properties become `readonly` and their values become literal types.
- `as const` is compile-time only: it does **not** freeze the object at runtime (use `Object.freeze`).
- `const x: T = value` widens `x` to `T`. `const x = value satisfies T` checks against `T` but keeps the real, narrower type (`string` stays `string`, a tuple stays a tuple).
- `satisfies` also catches excess properties and typos in keys.
- Combine: `value as const satisfies T`.

## What to say in the interview
"I use `as const` to keep literals and tuples, then derive types from the value so I never maintain a list twice. I use `satisfies` when I want the compiler to validate an object against a type but still use the specific types of its properties, for example a palette where some entries are strings and some are tuples. An annotation would widen every entry to the union."

## Common mistakes
- Thinking `as const` makes the object immutable at runtime.
- Using an annotation where `satisfies` is needed, then writing `as` casts to get the narrow type back.
- Forgetting that `as const` arrays are `readonly`, so `.push` and assigning to `string[]` fail.
- `Array.prototype.includes` on a readonly tuple rejects a plain `string` argument: widen the array with `(ROUTES as readonly string[])` or use a guard.

## Common follow-up questions
- How would you generate a union from an object's values? (`(typeof OBJ)[keyof typeof OBJ]`)
- Which TypeScript version added `satisfies`? (4.9)
- Difference between `as const` and a type assertion `as Foo`? (`as const` narrows, `as Foo` overrides.)
