# useInterval

**`useInterval` wraps `setInterval` so it works with React's render cycle.** It keeps the latest callback in a ref, so the timer never uses stale state and never has to restart just because the callback changed.

## Analogy
Think of an alarm clock (the interval) and a sticky note taped to it (the ref). The alarm keeps ringing on schedule. Each time the component renders, you only replace the **note** (the callback). You never rebuy the alarm clock, so it never loses its rhythm, and when it rings it reads whatever the note says right now.

## Key points
- `setInterval(callback, delay)` captures the `callback` from the render in which it was created. If your effect has `[]` deps, that is the **first** render's callback: `count` is frozen at `0`. This is the stale closure.
- Fix: **ref-callback pattern**. `savedCallback.current = callback` in one effect, and the interval calls `savedCallback.current()`.
- The interval effect depends on `[delay]` only. A new callback does not restart the timer, a new delay does.
- `delay = null` is the standard way to pause. No extra boolean needed.
- Always return a cleanup: `return () => clearInterval(id)`.
- StrictMode (dev) mounts, unmounts and mounts again. Because of cleanup you still end up with exactly one timer.
- Alternative: use the functional update `setCount(c => c + 1)`. It avoids the stale value for that one case, but the hook must still handle arbitrary callbacks (props, other state, refs), so the ref pattern is the real answer.

## What to say in the interview
"If I call `setInterval` in an effect with an empty dependency array, the callback closes over the first render and goes stale. If I add the callback to the dependencies, the timer restarts on every render and never reaches its delay. So I store the latest callback in a ref, update it in its own effect, and let the interval call `ref.current()`. The interval effect depends only on `delay`, uses `null` to pause, and clears the timer in its cleanup."

## Common mistakes
- Empty deps with `setCount(count + 1)`: the counter sticks at `1`.
- Putting `callback` in the deps: the interval is recreated on every render, and with a fast re-render the callback may never fire.
- Forgetting `clearInterval` on cleanup, which leaks timers and calls `setState` after unmount.
- Writing the ref during render (`ref.current = callback` in the body). It usually works, but writing refs in render is not concurrent-safe; do it in an effect.
- Treating `delay = 0` as paused. `0` is a valid delay, only `null` pauses.

## Common follow-up questions
- Why is `setInterval` inaccurate, and how do you build a drift-free timer (compare against `Date.now()`)?
- What happens to timers in background tabs?
- How would you add `start`, `stop` and `reset` controls to the hook?
- How would you test it with `jest.useFakeTimers()` and `act`?
