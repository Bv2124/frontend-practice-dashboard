# useCounter

**`useCounter` packages a number and the actions that change it (increment, decrement, reset, set) behind one function call.** Bounds and step are options, so the same hook serves a cart quantity, a score or a pager.

## Analogy
A **tally counter** (the clicker used at a venue door). The clicker has a counter and buttons. A "max capacity" limiter is just a stopper inside the same device.

## Key points
- Hooks share **logic**, not state: the cart counter and the score counter are fully independent.
- Always use functional updates (`setCount(c => ...)`), so calling `increment()` twice in one handler adds twice.
- Centralise bounds in one `clamp` helper and use it for every write, including the initial value and `set`.
- `useCallback` keeps the action identities stable, so children wrapped in `React.memo` do not re-render needlessly.
- Return an **object** when there are many values and callers pick only some. Return a tuple when there are two and renaming is common.
- `reset` depends on `initialValue`; the others depend on `step`, `min`, `max`. List dependencies honestly.

## What to say in the interview
"The hook holds one number. Every update goes through a `clamp` function and uses a functional update, so bounds are always respected and rapid calls never see stale data. The actions are memoised with `useCallback` and depend only on the options. I return an object so each consumer takes what it needs. If the transitions grew more complex I would move to `useReducer`."

## Common mistakes
- Clamping only in `increment`, so `set(999)` or a huge `initialValue` still breaks the bounds.
- `setCount(count + step)` closing over an old `count`.
- Omitting `step` from the `useCallback` dependency list, so a changed step is ignored (a stale closure).
- Mutating options or sharing a module-level variable instead of per-instance state.

## Common follow-up questions
- Rewrite with `useReducer`? (Actions like `{ type: "inc" }` and a pure reducer; easier to test and extend.)
- What if `min > max`? (Validate, or swap, or throw in development.)
- How would you make it controlled by a parent? (Accept `value` and `onChange` instead of owning the state.)
- How would you test it? (`renderHook`, `act`, assert `result.current.count`.)
