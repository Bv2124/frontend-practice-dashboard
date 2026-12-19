# Polling

**Polling means asking the server for the current state again and again until something you wait for has happened.** It is the simplest way to show live progress when the server cannot push updates.

## Analogy
Waiting for a parcel by walking to the door every minute to check if it arrived. Stop checking when it is there (stop condition), stop when you leave the house (cleanup), and do not send ten people to check at the same time (no overlapping requests).

## Key points
- **Recursive `setTimeout`**: ask, wait for the answer, handle it, then schedule the next ask. `setInterval` fires on a fixed clock even if the last request is still running.
- Every polling loop needs a **stop condition** (`done`, `failed`, max attempts).
- **Cleanup** in the effect: `cancelled = true` and `clearTimeout`. Check `cancelled` after each `await` so a late answer cannot set state.
- **Resilience**: tolerate a few failures in a row, then give up with a clear message. Consider a growing delay (backoff).
- Be kind to the server: sensible interval, pause when the tab is hidden (`document.visibilityState`), stop when not needed.
- Alternatives: **long polling** (server holds the request), **Server-Sent Events** (one way push), **WebSockets** (two way). Polling is simple and works everywhere, but wastes requests.
- React Query: `refetchInterval` (it can be a function that returns `false` to stop) does the loop, cleanup and dedupe for you.

## What to say in the interview
"I start an async poll function from an effect. After each answer I update state and, if the job is still running, schedule the next poll with setTimeout, so requests never overlap. A cancelled flag and clearTimeout in the cleanup stop it on unmount. One failed poll is retried, three in a row stop with a message. For production I would pause on hidden tabs, add backoff, and consider SSE or WebSockets if updates must be instant."

## Common mistakes
- `setInterval` without clearing it (a leak that keeps running after unmount).
- No stop condition, so a finished job is still asked about forever.
- Overlapping requests when the server is slow, with answers arriving out of order.
- Treating the first network hiccup as a permanent failure.
- Not checking `cancelled` after `await`, so state updates happen on an unmounted component or for an old job.
- Putting the timer id in state (it causes re-renders and stale values). A local `let` or a ref is enough.

## Common follow-up questions
- How do you avoid hammering the server when thousands of users poll?
- How would you add exponential backoff to the interval?
- What are the differences between polling, long polling, SSE and WebSockets?
- How would you test this with fake timers?
