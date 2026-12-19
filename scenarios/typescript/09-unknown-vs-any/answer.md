# unknown vs any

**`any` turns type checking off; `unknown` is the type-safe "I do not know yet".** You can assign anything to both, but you can do nothing with an `unknown` until you narrow it.

## Analogy
`any` is a **sealed box you are allowed to use as if you knew what is inside** (you may get a nasty surprise). `unknown` is a **sealed box you must open and inspect** before using the contents.

## Key points
- `any` is contagious: it spreads through assignments and hides bugs.
- `unknown` forces a check: `typeof`, `instanceof`, `Array.isArray`, `in`, or a custom guard.
- A **type guard** is a function returning `value is T`. Inside the `if`, TypeScript trusts you.
- `JSON.parse` returns `any`. Treat it as `unknown` and validate (hand-written guard or a library such as zod).
- With `strict`, `catch (err)` is `unknown`. Narrow it before reading `err.message`.
- A type guard is a promise you write yourself. If the check is wrong, the type is wrong. Test it.

## What to say in the interview
"I never let `any` into the codebase for outside data. I take `unknown`, validate the shape with a type guard or zod, and only then get a typed value. `any` hides bugs until runtime, `unknown` moves them to compile time. In catch blocks I check `instanceof Error` before reading the message."

## Common mistakes
- `JSON.parse(text) as User`: a cast, not a check. A wrong payload still flows through as `User`.
- Writing a type guard that checks only some fields.
- Using `any` "just for now" and never removing it.
- Forgetting that `typeof null === "object"` when checking object shapes.

## Common follow-up questions
- How is `unknown` different from `never` and `object`?
- How would you validate with zod instead of a hand-written guard?
- What does `value is User` change compared with returning `boolean`?
