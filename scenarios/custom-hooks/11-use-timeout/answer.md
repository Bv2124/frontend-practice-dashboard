# useTimeout

**`useTimeout` is `setTimeout` made safe for React.** It runs a callback once after a delay, always with fresh state, cleans up on unmount, and exposes `reset` and `clear` controls.

## Analogy
It is a **kitchen timer**. You set it once (mount), it rings once, and you can turn it off (`clear`) or twist it back to the start (`reset`). When you leave the kitchen (unmount) you must switch it off, otherwise it rings in an empty room.

## Key points
- Same stale closure problem as `useInterval`: keep the latest callback in a **ref** and call `ref.current()` when the timer fires.
- Keep the timer id in a **ref** too, so `clear` and `reset` can reach it from event handlers. State would cause useless re-renders.
- `set` (a.k.a. `reset`) always clears first, so you can never have two timers alive.
- Wrap `set` and `clear` in `useCallback` so effects that depend on them do not re-run each render.
- `delay === null` disables the timer. `0` is still a valid delay.
- Cleanup (`return clear`) stops the timer on unmount and when `delay` changes. In StrictMode you get mount, unmount, mount and still only one live timer.
- Set the id ref back to `null` when the timer fires, so `clear` is a harmless no-op afterwards.

## What to say in the interview
"I keep the callback in a ref so the timer always runs the latest version, and I keep the timer id in a ref so I can clear it from anywhere. A `set` function clears any pending timer and starts a new one. An effect calls `set` on mount and on delay change and returns `clear` as cleanup. The hook returns `reset` and `clear`, wrapped in `useCallback`, so a toast can pause on hover and resume on leave."

## Common mistakes
- Starting a new `setTimeout` without clearing the old one: two callbacks fire.
- Storing the timer id in state (extra renders) or in a plain variable (reset on every render).
- Not clearing on unmount: the callback calls `setState` on an unmounted component.
- Using `if (!delay)` which treats `0` as disabled.
- Closing over the first `callback` and calling an outdated `onClose`.

## Common follow-up questions
- How do you implement pause and resume that remembers the remaining time?
- How would you build `useDebounce` on top of `useTimeout`?
- How would you test a timer with `jest.useFakeTimers()`?
- How do you animate a progress bar that matches the timeout?
