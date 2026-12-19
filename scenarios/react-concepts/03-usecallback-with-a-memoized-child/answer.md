# useCallback with a memoized child

**`useCallback` returns the same function object between renders until its dependencies change.** Its job is to keep a prop stable so `React.memo` on the child can actually skip the render.

## Analogy
A phone number written on a card. If you reprint the card every morning (new function each render) the receptionist thinks it is a new contact. Keeping the same card until the number really changes lets her ignore it.

## Key points
- Functions are objects: `() => {}` is a new reference on every render.
- `useCallback` alone does nothing useful. It pays off when the function is passed to a `memo` child, or is a dependency of `useEffect` / `useMemo`.
- Dependencies: anything the callback *reads* from the component scope. Leave one out and you get a **stale closure**.
- Prefer functional updates (`setTotal(t => t + 1)`) so the callback does not need `total` and can have `[]`.
- If a callback must read changing data but should stay stable, store the data in a ref (`latest.current = text`) and read the ref inside the callback.
- `useCallback(fn, deps)` is equivalent to `useMemo(() => fn, deps)`.

## What to say in the interview
"Every render creates new function objects, so a memoized child that receives a callback re-renders anyway. I wrap the callback in `useCallback` with correct dependencies, and use functional state updates to keep the dependency list short. I only do this when the child is memoized or the function is an effect dependency, otherwise it is extra work for no benefit."

## Common mistakes
- Using `useCallback` on a handler passed to a plain (non-memo) component and expecting a speed-up.
- An empty dependency array while reading state: the callback keeps the first value forever.
- Disabling the exhaustive-deps lint rule instead of fixing the design.

## Common follow-up questions
- When is `useCallback` pointless? (No memo child, cheap child, function used only in a DOM event.)
- How does the latest ref pattern work, and what is its downside?
- What would the React Compiler change here?
