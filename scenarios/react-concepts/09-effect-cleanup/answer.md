# Effect cleanup

**An effect's cleanup function undoes what the effect set up.** React calls it before re-running the effect and when the component unmounts, so subscriptions, timers and listeners do not leak.

## Analogy
Switching off the lights when you leave a room. Every effect that "switches something on" needs to say how to switch it off.

## Key points
- `useEffect(() => { setup; return () => cleanup; }, [deps])`.
- Order when dependencies change: (1) render, (2) cleanup of the *previous* effect (with the old values), (3) the new effect.
- On unmount only the cleanup runs.
- Things that need cleanup: `setInterval` / `setTimeout`, `addEventListener`, WebSocket / SSE connections, subscriptions to stores, observers (`ResizeObserver`, `IntersectionObserver`), in-flight requests (`AbortController`).
- Without cleanup you get leaks, duplicated handlers, updates from stale subscriptions and setState on stale data.
- Cleanup closes over the same render's values, so it reliably removes the same listener or connection that was added.
- StrictMode (development) runs setup, cleanup, setup on mount to reveal missing cleanups.

## What to say in the interview
"Any effect that starts something ongoing has to return a cleanup that stops it. React runs that cleanup before the next run of the effect and on unmount. Here each room change would otherwise open another connection while the old ones keep running, so I store the connection and call `disconnect()` in the cleanup."

## Common mistakes
- Forgetting cleanup for `addEventListener` or `setInterval`.
- Removing a *different* function than the one added (for example a new inline arrow).
- Putting the connection in state when it is only needed for cleanup (a local variable inside the effect is enough).

## Common follow-up questions
- How do you cancel a fetch in an effect? (`AbortController.abort()` in the cleanup, or an `ignore` flag.)
- Does cleanup run when the effect has no dependencies array? (Before every re-run, so after every render.)
- What if the cleanup needs the latest value? (Read it from a ref.)
