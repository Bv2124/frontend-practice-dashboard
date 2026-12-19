# Discriminated union reducer

**A discriminated union is a union of object types that share one literal field (the discriminant), usually `type`.** Checking that field narrows the object to one exact member, so each `case` sees only the fields that belong to it.

## Analogy
Think of **parcels with a colour sticker**. A red sticker always means "contains a text", a blue sticker always means "contains an id". Once you read the sticker you know what is inside without opening it twice.

## Key points
- Each action is `{ type: "literal"; ...its own payload }`. No optional fields that "might" exist.
- `switch (action.type)` narrows `action` in each `case`.
- Never mutate: return a new array (`[...state, x]`, `map`, `filter`).
- **Exhaustiveness**: in `default`, assign `action` to a `never` variable. If a union member is unhandled, it is not `never` and the compiler reports it.
- Adding a new action later breaks the build in every reducer that forgot it. That is a feature.
- This is the same shape React's `useReducer` expects: `useReducer(reducer, [])`.

## What to say in the interview
"I type actions as a discriminated union with a literal `type`. Inside the switch TypeScript narrows each action, so payloads are checked without casts. In the default branch I assign the action to `never`, which makes the compiler fail if someone adds an action and forgets the reducer. The reducer is pure, so it is trivial to unit test."

## Common mistakes
- `type: string` instead of literal types: narrowing stops working.
- A single action type with optional payload fields (`payload?: ...`): you must guess what exists.
- Mutating the state array (`state.push`) so React does not see a change.
- No `default` / `never` check, so new actions are silently ignored.

## Common follow-up questions
- How do you derive the action type from action creators (`ReturnType`)?
- When would you choose Redux Toolkit's `createSlice` instead of a hand-written reducer?
- How do you share the discriminant approach for API results (`{ ok: true; data } | { ok: false; error }`)?
