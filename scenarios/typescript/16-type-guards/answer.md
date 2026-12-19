# Type guards

**A type guard is a check that narrows a value's type; a user-defined guard is a function with a return type like `value is T`.** When it returns `true`, TypeScript treats the argument as `T` in that branch.

## Analogy
A type guard is a **security guard at a door** who checks a pass and announces "VIP coming through". From then on everyone inside the room treats that person as a VIP. If the guard is sloppy and lets in the wrong person, the whole room is misinformed, and nothing warns you.

## Key points
- Built-in guards: `typeof`, `instanceof`, `in`, `Array.isArray`, equality (`kind === "circle"`).
- **User-defined guard**: `function isX(v: unknown): v is X`. The return type is a *type predicate*, the body returns a boolean.
- **Generic guard**: `isDefined<T>(v: T | null | undefined): v is T` makes `.filter(isDefined)` return `T[]`.
- **Assertion function**: `asserts v is T` returns nothing but throws on failure. After the call, `v` is narrowed in the rest of the scope.
- Discriminated unions often need no custom guard: `if (shape.kind === "circle")` already narrows.
- The predicate is not verified by the compiler. A wrong body makes a wrong type.

## What to say in the interview
"For built-in checks I use `typeof`, `instanceof`, `in` or a discriminant. When the check is reused or the shape is complex I write a type predicate such as `value is ApiError`, and a generic `isDefined` so `filter` narrows the array type. I use an assertion function when failing fast is better than branching. The compiler trusts the predicate, so I keep guards small and test them."

## Common mistakes
- A guard that checks only part of the shape (the type then lies).
- Returning `boolean` instead of `value is T`, so nothing narrows.
- Using `filter(Boolean)` and expecting the type to narrow (it removes `0` and `""` too, and older versions do not narrow the type).
- Using `typeof x === "object"` without excluding `null`.
- Casting with `as` instead of guarding.

## Common follow-up questions
- Difference between `x is T` and `asserts x is T`?
- Can a type guard narrow in the `else` branch? (yes: to the remaining union members)
- How do libraries like zod relate to type guards? (they generate the check and the type together)
