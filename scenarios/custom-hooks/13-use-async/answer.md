# useAsync

**`useAsync` turns any promise-returning function into declarative state: `status`, `data` and `error`.** It centralises loading and error handling and protects against race conditions and unmounted updates.

## Analogy
It is a **restaurant order ticket**. The ticket goes from "waiting" (pending) to "served" (success) or "sent back" (error). If you place a second order before the first arrives, the waiter only brings the **latest** one to your table; the old plate is quietly thrown away.

## Key points
- Four states: `idle`, `pending`, `success`, `error`. A single state object keeps `status`, `data` and `error` consistent (no impossible combos like loading and error at once).
- `execute(...args)` is the imperative entry point; an effect with `immediate` calls it on mount.
- **Latest function in a ref**: callers pass inline arrows. If `execute` depended on `asyncFunction`, its identity would change every render and `useEffect(() => execute(), [execute])` would loop.
- **Race condition**: a slow earlier request can resolve after a later one. Tag each call with an incrementing id and ignore results whose id is no longer the latest.
- **Unmounted update**: a `mountedRef` (set in an effect, cleared in cleanup) stops `setState` after unmount. Set it to `true` inside the effect so StrictMode's mount, unmount, mount still ends up `true`.
- `execute` catches errors and stores them, so callers do not need `try/catch`. Decide and document this (it resolves `undefined` on failure).
- Keeping the previous `data` while pending avoids layout flicker (stale-while-revalidate feel).
- A real cancel uses `AbortController`; ignoring the result is the minimum.

## What to say in the interview
"I model the request as a small state machine with `idle`, `pending`, `success` and `error`. `execute` is a stable `useCallback` that reads the latest async function from a ref. Every call gets an id from a ref counter and only the latest call is allowed to set state, which fixes out of order responses. A mounted ref prevents updates after unmount. With `immediate: true` an effect runs it on mount. In production I would reach for React Query, but this shows the mechanics."

## Common mistakes
- Putting `asyncFunction` in the `useCallback` deps and getting an infinite fetch loop with inline functions.
- Not handling out of order responses: clicking quickly shows data for the wrong item.
- Separate `loading`, `error`, `data` booleans that can disagree.
- Setting state after unmount (React 18 no longer warns, but it is still wasted work and a sign of leaked work).
- Forgetting to reset `error` on a new call, so the old error flashes next to the spinner.
- Swallowing errors with no way for the UI to see them.

## Common follow-up questions
- How do you cancel the actual HTTP request (AbortController, `signal`)?
- How would you add retry with backoff, caching or request deduplication?
- When should this be `useReducer`?
- How does React 19's `use` or React Query change this?
