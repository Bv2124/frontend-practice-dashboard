# useThrottle

**Throttling limits how often something may happen: at most once per time window.** `useThrottle` returns a rate limited copy of a value, so a scroll, resize or mouse move stream updates your UI at a steady pace instead of hundreds of times per second.

## Analogy
A **bouncer at a club**. One person may enter every ten seconds, no matter how long the queue is. A debounce would instead say "I will let people in once the queue stops growing".

## Key points
- State holds the throttled value; a `useRef` holds the timestamp of the last release. Writing a ref does not re-render.
- If the window has passed (`elapsed >= interval`) release immediately (**leading** edge). Otherwise schedule the release for the remaining time (**trailing** edge).
- The trailing timer guarantees the **last** value is never dropped.
- Cleanup `clearTimeout` so a newer value replaces the pending one and nothing runs after unmount.
- Dependencies `[value, interval]`.
- Debounce: only the last value after silence. Throttle: values at a regular pace while the stream is active.

## What to say in the interview
"I store when I last released a value in a ref. Whenever the input changes, an effect checks how much time passed. If the interval has elapsed I update state straight away, otherwise I schedule an update for the remaining time and cancel it in the cleanup if a newer value arrives. That gives at most one update per interval and the final value is always delivered."

## Common mistakes
- Using state for `lastRun`, which triggers extra renders.
- Dropping the trailing value, so the UI stays on an old number after the user stops moving.
- Forgetting the cleanup, so timers fire after unmount.
- Using throttle where debounce is right (search box) or the reverse (scroll position).
- Creating the throttled function inside the render body so its internal timestamp resets every render.

## Common follow-up questions
- Debounce vs throttle, with examples? (Search = debounce; scroll/resize/drag = throttle.)
- Leading vs trailing? (First call immediately vs last call at the end of the window.)
- How would you throttle a callback? (Keep `lastCall` and a timer in refs inside `useCallback`.)
- Could `requestAnimationFrame` replace it? (Yes, for visual updates: one per frame.)
