# Stopwatch

**A stopwatch stores WHEN it started and computes elapsed time from the clock; the interval only forces a re-render.** Counting ticks drifts, reading `Date.now()` does not.

## Analogy
Think of a **runner and a referee with a wall clock**. The referee does not count "one, two, three" aloud (that drifts); he writes down the clock time when the race starts and subtracts when you ask. The interval is just someone tapping him on the shoulder to look again.

## Key points
- State: `startedAt` (timestamp or `null`), `accumulated` (ms from previous runs), `now` (last tick), `laps`.
- `elapsed = accumulated + (startedAt ? now - startedAt : 0)` is derived, so Stop/Start continue correctly.
- Stop folds the current run into `accumulated` and sets `startedAt = null`.
- `useEffect` starts `setInterval` only while running and **returns a cleanup** that clears it.
- With StrictMode the effect runs, cleans up, runs again in development; a correct cleanup makes that invisible.
- `setInterval` is only a trigger (about every 10ms). Its callbacks can be late or throttled; the clock is the truth.
- Laps store the total elapsed time; the split is the difference to the previous lap (laps are newest first, so compare with the next array entry).
- Format with `Math.floor`, `%` and `padStart`.
- Accessibility: `role="timer"` on the display, real buttons with changing text, disabled states.

## What to say in the interview
"I do not increment a counter each tick because intervals drift and get throttled. I store the start timestamp and accumulated time and derive elapsed from Date.now(). The effect starts an interval only while running and clears it in the cleanup. Laps are a list of totals and I compute splits at render time. I would extract the logic into a useStopwatch hook, and use requestAnimationFrame if I wanted a very smooth display."

## Common mistakes
- `setTime(time + 10)` inside `setInterval`: stale closure and drift.
- No `clearInterval` on stop or unmount (timers stack up, display runs too fast).
- Putting `elapsed` in the effect dependency array, which re-creates the interval every tick.
- Resetting to zero on Stop instead of keeping accumulated time.
- Mutating the laps array with `push`.

## Common follow-up questions
- How would you build a useStopwatch hook?
- How would you make it survive a page refresh?
- How would you test timer code (fake timers)?
