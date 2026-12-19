# throttle

**Throttle limits a function to at most one run per time window.** Unlike debounce, it keeps firing during a long burst, just not too often.

## Analogy
A **tap that drips**: however hard you push the handle, only one drop falls every second.

## Key points
- Store `lastRun` (timestamp) or a timer in a closure.
- Leading: run if `now - lastRun >= wait`.
- Trailing: while ignoring calls, keep the latest args and schedule ONE timer for the remaining time.
- Do not create a new timer per ignored call. Reuse the pending one.
- A trailing run updates `lastRun`, so the next window starts from it.
- Keep the caller's `this` and use the LATEST arguments for the trailing call.
- Use cases: scroll, mousemove, resize, rate limited button clicks. Debounce suits "wait until the user stops" (search box).

## What to say in the interview
"I store the time of the last run. If enough time has passed I run now. Otherwise I save the latest arguments and schedule one trailing timer for the remaining time, so the last event is never lost. Throttle guarantees a steady rate, debounce waits for silence."

## Common mistakes
- Dropping the last call so the UI ends in a stale state (no trailing run).
- Creating a timer for every ignored call.
- Forgetting to update `lastRun` after a trailing run.
- Using an arrow function wrapper and losing `this`.
- Trailing call using the FIRST args instead of the latest.

## Common follow-up questions
- Throttle vs debounce use cases?
- Can you build throttle from debounce?
- How would you use `requestAnimationFrame`?
