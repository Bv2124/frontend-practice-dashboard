# React 19 use(), useActionState, useOptimistic

Build a small "profile and comments" panel using three React 19 features. All data is fake and async (`fakeApi.js`, `setTimeout` only, no network).

> This scenario installs React 19 in Sandpack (see `meta.json`). Hooks like `use`, `useActionState` and `useOptimistic` do not exist in React 18.

## Part A: `use()`
1. `UserCard` receives a **promise** from its parent and reads it with `use(userPromise)`. No `useEffect`, no loading state inside `UserCard`.
2. `App` wraps it in `<Suspense fallback="Loading user...">`.
3. **Next user** button loads user 2, 3, 1... The promise comes from `getUser(id)` which caches per id (stable promise). Update it inside `startTransition` so the old card stays visible while the new one loads.

## Part B: `useActionState` form
1. The comment form uses `<form action={formAction}>` with `formAction` from `useActionState`.
2. The action reads `formData.get("text")`, validates (not empty), calls `saveComment(text)`, and returns `{ error }` state. The submit button is disabled while `isPending` and shows `Posting...`.
3. Typing `fail` anywhere in the comment makes the fake server reject: show the error and keep the typed text in the input.

## Part C: `useOptimistic`
1. Show the comments list with `useOptimistic`. As soon as the form is submitted, the new comment appears greyed out with `(sending...)`.
2. When the server responds, the real comment replaces it. On failure the optimistic comment disappears.

## Expected behaviour
| Action | Result |
|---|---|
| Load page | `Loading user...`, then `Ada Lovelace` |
| Click **Next user** | Old user stays visible, then switches to `Grace Hopper` |
| Post `Nice!` | Comment appears at once as sending, ~800 ms later it is solid |
| Post `this will fail` | Comment appears, then vanishes, error message shown, text stays in the input |
