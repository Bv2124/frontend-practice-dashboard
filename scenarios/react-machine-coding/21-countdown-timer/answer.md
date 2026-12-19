# Countdown timer

**A countdown stores an absolute end time and, on every tick, shows `endAt - now`.** A status value (`idle`, `running`, `paused`, `finished`) drives which buttons and messages appear.

## Analogy
Think of a **kitchen egg timer versus a train departure board**. Subtracting 1 each second is like trusting your own counting. Writing "the train leaves at 14:05" (the end timestamp) and glancing at the wall clock is always right, even if you looked away for a while.

## Key points
- `status` as a single state machine value replaces several booleans that could contradict each other.
- `remaining` (ms) is state. `endAt` is a **ref**: it is bookkeeping for the interval, it does not need to cause a render.
- Effect depends on `[status]` and only runs an interval when `running`; cleanup clears it. Pause, finish and unmount are all covered by the same cleanup.
- On tick: `left = endAt.current - Date.now()`. If `left <= 0` set `remaining = 0` and `status = "finished"`.
- Show `Math.ceil(remaining / 1000)`, otherwise `00:00` appears one second too early.
- Clamp inputs to the valid range; lock them while not idle.
- Reset is a single place that sets status and remaining back.
- `role="status"` / `aria-live` so "Time's up!" is announced; `<progress>` for a native accessible bar.
- StrictMode runs effects twice in dev: the cleanup makes it harmless.

## What to say in the interview
"I use a status string and the remaining milliseconds as state. When starting I store the absolute end time in a ref and the effect ticks an interval while running, computing end minus now so lateness never accumulates. The cleanup clears the interval, so pause, reset and unmount are safe. At zero I switch the status to finished. I would extract this into a useCountdown hook."

## Common mistakes
- `setSeconds(s => s - 1)` in an interval: drifts, and with a stale closure it often freezes.
- Forgetting `clearInterval`, so the timer ticks twice as fast after Resume.
- Allowing negative numbers because zero is only checked with `===`.
- Using many booleans (`isRunning`, `isPaused`, `isDone`) that can be inconsistent.
- Editing the duration while running.

## Common follow-up questions
- How would you fire an `onComplete` callback exactly once?
- How would you add a preset list (1, 5, 10 minutes)?
- How would you keep it accurate when the tab is hidden?
