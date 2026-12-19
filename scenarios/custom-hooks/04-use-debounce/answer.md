# useDebounce

**Debouncing delays an update until the input has been quiet for a set time.** `useDebounce` returns a lagging copy of a value so expensive work (API call, filtering, autosave) runs once after the user stops typing, not on every keystroke.

## Analogy
An **elevator door**. Each person who walks in restarts the "close the door" timer. The door only closes after nobody has entered for a few seconds.

## Key points
- State holds the debounced value. The effect starts a `setTimeout` that copies `value` into it.
- The effect **cleanup** (`clearTimeout`) cancels the previous timer. That cancel-and-restart is the whole trick.
- Dependencies are `[value, delay]`: a new value or a new delay restarts the timer.
- The first render returns `value` immediately (initial state is `value`), so there is no empty flash.
- Use the debounced value as the trigger: `useEffect(() => search(debounced), [debounced])`.
- Cleanup also prevents `setState` after unmount.
- Debounce = wait for silence (search box). Throttle = at most once per interval (scroll, resize).

## What to say in the interview
"I keep a `debounced` state initialised to the incoming value. A `useEffect` keyed on `value` and `delay` starts a timeout that copies the value into state, and its cleanup clears the timeout. So every change cancels the pending update, and only the value that survived `delay` ms of silence is published. Consumers then run their expensive effect on the debounced value."

## Common mistakes
- No cleanup: every keystroke eventually fires its own update, so nothing is debounced and stale values arrive late.
- Debouncing the **handler** by creating a new debounced function on every render (the timer state is lost each render).
- Forgetting `delay` in the dependency array.
- Starting with `useState("")` instead of `useState(value)`, which causes an initial flash of empty content.
- Not handling out-of-order responses in the fetch triggered by the debounced value (use abort, see `useFetch`).

## Common follow-up questions
- Debounce vs throttle? (Wait for silence vs rate limit.)
- How do you write `useDebouncedCallback`? (Keep the timer id in a `useRef`, clear it on each call and on unmount.)
- Leading vs trailing edge debounce?
- How do you test it? (`vi.useFakeTimers()` and `vi.advanceTimersByTime`.)
