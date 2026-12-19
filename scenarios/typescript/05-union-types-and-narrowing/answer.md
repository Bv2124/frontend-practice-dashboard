# Union types and narrowing

**A union type means "one of these types", and narrowing is how you prove which one it is.** Inside a narrowed branch TypeScript treats the value as the more specific type.

## Analogy
A union is a **sealed parcel** that could hold a book or a plant. Until you open it (check it), you may only do things that are safe for both, like "carry it". Opening it (narrowing) lets you "read" or "water" it.

## Key points
- Before narrowing you can only use members that exist on **every** type in the union.
- `typeof` narrows primitives (`"string"`, `"number"`, `"boolean"`, `"undefined"`...).
- `Array.isArray` narrows arrays. `instanceof` narrows class instances (`Date`, `Error`).
- The `in` operator narrows objects by property: `"swim" in pet`.
- `value == null` checks both `null` and `undefined` in one go.
- Early `return` narrows the rest of the function: the checked member is removed from the union.
- Truthiness narrowing (`if (value)`) also removes `0`, `""` and `false`. Be explicit when those are valid.

## What to say in the interview
"I model uncertainty with a union and then narrow it using the right check for the job: `typeof` for primitives, `Array.isArray` for arrays, `instanceof` for classes and `in` for object shapes. I prefer early returns so the remaining code sees a smaller type, and I avoid `as` because it silences the compiler instead of proving anything."

## Common mistakes
- Using `as string` instead of checking. It compiles, but a wrong guess crashes at runtime.
- Narrowing with truthiness when `0` or `""` are valid values.
- `typeof x === "object"` also matches `null` and arrays. Check `null` first.
- Forgetting that narrowing is lost inside callbacks if the variable is reassigned later.

## Common follow-up questions
- What is a discriminated union and why is it easier than `in` checks? (See the reducer scenario.)
- How do you write your own type guard (`value is string`)?
- How do you make sure every union member is handled? (`never` exhaustiveness check.)
