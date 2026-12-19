# Test debounce with fake timers

**Fake timers replace the real clock with one you control, so you can test time based code instantly and deterministically.** You call the code, move time with `vi.advanceTimersByTime`, and assert on a spy.

## Analogy
Fake timers are a **TV remote for time**. Instead of sitting through a 300 ms pause, you press "skip 299 ms", check that nothing happened, then press "skip 1 ms" and check that it did.

## Key points
- `vi.useFakeTimers()` fakes `setTimeout`, `setInterval` and `Date`. Always pair it with `vi.useRealTimers()` in `afterEach`.
- `vi.advanceTimersByTime(ms)` moves the clock and runs timers that become due. `vi.runOnlyPendingTimers()` runs what is queued now. `vi.runAllTimers()` runs everything (can loop forever with an interval).
- Test **both sides of the boundary**: `delay - 1` (not called) and `delay` (called).
- A debounce must restart on each call, use the last arguments, support `cancel`, and be reusable.
- With `userEvent`, create it with `userEvent.setup({ advanceTimers: vi.advanceTimersByTime })` and use `vi.useFakeTimers({ shouldAdvanceTime: true })`, otherwise the internal waits never finish and the test times out.
- In React, create the debounced function once (`useMemo` or `useRef`) and cancel it on unmount, or the pending call fires after the component is gone.
- `findBy*` and `waitFor` use timers too. With fake timers prefer advancing the clock explicitly.

```js
vi.useFakeTimers();
const fn = vi.fn();
const debounced = debounce(fn, 200);
debounced("abc");
vi.advanceTimersByTime(199); // fn not called
vi.advanceTimersByTime(1);   // fn called once with "abc"
```

## What to say in the interview
"I never wait for real time in tests. I turn on fake timers, call the debounced function several times, advance the clock to one millisecond before the delay and assert the spy was not called, then advance one more millisecond and assert it was called once with the last arguments. I also test that every call restarts the countdown, that cancel works, and I restore real timers in afterEach."

## Common mistakes
- Using `await new Promise(r => setTimeout(r, 300))` in a test (slow and flaky).
- Forgetting `vi.useRealTimers()`, so later tests behave strangely.
- Using `userEvent` with fake timers without `advanceTimers` (the test hangs and times out).
- Only testing the "after the delay" case, not "just before the delay".
- `runAllTimers()` with a `setInterval`, which loops forever.
- Re-creating the debounced function on every render, so each keystroke gets its own timer and nothing is debounced.

## Common follow-up questions
- How is throttle tested differently from debounce?
- How do you mock the current date? (`vi.setSystemTime`.)
- What is the difference between `advanceTimersByTime` and `runAllTimers`?
- How would you test a `useDebouncedValue` hook? (`renderHook`, change props with `rerender`, advance time.)
