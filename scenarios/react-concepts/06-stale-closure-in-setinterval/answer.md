# Stale closure in setInterval

**A closure remembers the variables from the render in which it was created.** An interval started in an effect with `[]` keeps using the `count` of the first render, so `setCount(count + 1)` always means `setCount(0 + 1)`.

## Analogy
A closure is a backpack the function carries around. The backpack was packed during the first render with `count = 0`. Later renders pack new backpacks, but the interval keeps wearing the old one.

## Key points
- Every render is a snapshot: its own props, state and functions.
- `useEffect(fn, [])` runs `fn` once, so everything `fn` closes over is frozen at render #1.
- **Fix 1, functional update**: `setCount(c => c + 1)`. React passes the latest state in, nothing is read from the closure. Best choice for counters.
- **Fix 2, dependencies**: `[count]` and a cleanup. Correct, but the interval restarts on every tick (timing drifts, extra work).
- **Fix 3, latest ref**: `countRef.current = count` after each render, read `countRef.current` inside the interval. Use when you need to read, not just update.
- Always return `() => clearInterval(id)` from the effect.
- The same stale closure bug hits `addEventListener`, `setTimeout` and subscriptions in effects.

## What to say in the interview
"The interval callback closes over the `count` from the first render because the effect only runs once. So it keeps computing `0 + 1`. For a counter I use a functional update, which does not need the value from the closure. If I need to read the latest value I use a ref, and I do not lie to the dependency array."

## Common mistakes
- Silencing the exhaustive-deps warning instead of fixing the closure.
- Forgetting the cleanup, so intervals pile up after unmounting or in StrictMode.
- Adding `count` to the deps and not noticing the interval restarts every second.

## Common follow-up questions
- What does `useEffectEvent` (experimental) try to solve? (Reading the latest values without becoming a dependency.)
- Why is a ref update in an effect safer than writing it during render?
- How would you build a `useInterval(callback, delay)` hook? (Store the callback in a ref.)
