# useInterval

Write a custom hook `useInterval(callback, delay)` that runs `callback` every `delay` milliseconds, safely, inside a React component. Then see it working in the demo (`App.js`): a counter, a clock and a countdown all reuse the same hook.

You edit **`useInterval.js`**. `App.js` is the demo and is already finished.

## API

```js
useInterval(callback: () => void, delay: number | null): void
```

| Argument | Meaning |
|---|---|
| `callback` | Function to run on every tick. It may change on every render and **must always see the latest props and state**. |
| `delay` | Milliseconds between ticks. `null` means **paused** (no timer at all). |

The hook returns nothing.

## Requirements
1. The callback runs once every `delay` ms while the component is mounted.
2. The callback that runs is always the **latest** one (no stale closure). `setCount(count + 1)` inside it must keep counting `1, 2, 3...`.
3. Changing `delay` restarts the timer with the new delay. Changing only `callback` must **not** restart the timer.
4. `delay = null` pauses. Going from `null` back to a number resumes.
5. The timer is cleared on unmount and whenever the delay changes (no leaks, no "state update on unmounted component").

## Expected behaviour
| Situation | Result |
|---|---|
| `useInterval(() => setCount(count + 1), 1000)` | count goes 1, 2, 3... once per second |
| Same, but the user picks `250` ms | it now ticks 4 times faster, one timer only |
| `delay` becomes `null` (Pause button) | ticks stop, count stays |
| Component unmounts | `clearInterval` is called, nothing runs afterwards |

> Interviewers love this one because the "obvious" version looks right and is subtly broken. Explain why.
