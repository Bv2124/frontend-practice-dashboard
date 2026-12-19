# useTransition for a heavy filter

**`useTransition` lets you mark a state update as non-urgent**, so React keeps the UI responsive (typing, clicking) and renders the expensive update in the background. If a newer urgent update arrives, React throws the stale background work away.

## Analogy
A **restaurant waiter**. Taking the customer's order (the input) is urgent and happens immediately. Cooking the meal (rendering the big list) takes time and happens in the kitchen. If the customer changes the order, the kitchen drops the half cooked dish and starts the new one.

## Key points
- `const [isPending, startTransition] = useTransition();`
- Split the state in two: `query` (shown by the input, urgent) and `filter` (drives the slow list, non-urgent).
- On change: `setQuery(value)` immediately, then `startTransition(() => setFilter(value))`.
- React renders the urgent update first. Then it renders the transition **in the background and can interrupt it**. Interrupted renders are discarded.
- `isPending` is true while the transition is waiting, so you can dim the old results or show a hint. The old UI stays visible (no flash to an empty state).
- **Memoise the slow child** (`memo`). The urgent render re-renders `App` with the new `query`. Without `memo` the slow list also re-renders in that urgent render (same `filter`), and you are back to a laggy input.
- Transitions do not make code faster. They improve **responsiveness** (INP). Total work is the same or slightly more.
- Compare:
  - **Debounce**: waits a fixed time, then does the full work. The delay is always there.
  - **Transition**: starts at once, can be interrupted, no artificial delay.
  - **`useDeferredValue(query)`**: same idea when you do not own the setter (value from props).
  - **Virtualisation / pagination**: do less work. Best when the list itself is huge.
- Only wrap **state updates** in `startTransition`. Do not put the input's own state setter inside it (the input would lag and lose characters).

## What to say in the interview
"I split the state into `query`, which the input shows right away, and `filter`, which feeds the slow list. I set `query` normally and set `filter` inside `startTransition`. React renders the input first, and renders the list in the background, interrupting it if the user types again. I wrap the list in `memo` so the urgent render doesn't re-render it, and I use `isPending` to dim the old results. If the list were really huge I would also virtualise it, because a transition doesn't reduce the work."

## Common mistakes
- Putting the controlled input's `setState` inside `startTransition`: the input lags.
- Forgetting `memo` on the slow component, so the urgent render still pays the full cost.
- Expecting a transition to speed up the render (it does not, it reprioritises).
- Showing a spinner or empty state while pending instead of keeping the old content.
- Using `startTransition` for things that must be synchronous (controlled input values, `flushSync` cases).

## Common follow-up questions
- How do `useTransition` and `useDeferredValue` differ and when do you prefer each?
- How do transitions work with Suspense (showing old UI instead of a fallback)?
- How does this affect the INP Core Web Vital?
- Would you still debounce a network request in this scenario?
