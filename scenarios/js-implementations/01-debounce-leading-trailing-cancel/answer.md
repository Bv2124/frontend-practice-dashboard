# debounce (leading, trailing, cancel)

**Debounce delays a function until calls have stopped for `wait` ms.** It turns a burst of events (typing, resizing) into one call.

## Analogy
A lift door: every person who walks in **resets the door timer**. The lift only leaves after nobody has entered for a few seconds.

## Key points
- State lives in a closure: `timerId`, the latest `args`, and the latest `this`.
- Each call does `clearTimeout` then `setTimeout`. That is the whole idea.
- `trailing` runs on the timer; `leading` runs on the first call when no timer is active.
- Track "is there a pending trailing call?" separately, so leading + trailing does not fire twice for one call.
- `cancel` clears the timer and the saved arguments. `flush` runs the pending call now.
- Return a normal `function` (not an arrow) to keep the caller's `this`.
- Use cases: search-as-you-type, window resize, autosave. For scroll or mouse move use throttle.

## What to say in the interview
"I keep a timer id in a closure. Every call clears the timer and schedules a new one, saving the latest arguments and `this`. When the timer fires and trailing is on, I call the function with those saved values. For leading I run the function immediately when no timer is active. I also expose `cancel` and `flush` because UIs need to clean up on unmount."

## Common mistakes
- Forgetting `clearTimeout`, so every call fires (that is just a delay, not a debounce).
- Using an arrow function wrapper and losing `this`.
- Calling `fn` with the FIRST arguments instead of the LAST ones.
- Leading + trailing firing twice for a single call.
- Re-creating the debounced function on every React render (the timer state is lost).

## Common follow-up questions
- Debounce vs throttle?
- How do you debounce inside a React component?
- How would you add `maxWait`?
- What happens to a pending call when the component unmounts?
