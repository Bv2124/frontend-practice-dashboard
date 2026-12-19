# Test a custom hook

`useCounter.js` is finished. Your job is to write the tests in `useCounter.test.js`.

## The hook
```js
const { count, increment, decrement, reset } = useCounter({ initial = 0, step = 1, min = -Infinity, max = Infinity });
```
| Call | Result |
|---|---|
| `useCounter()` | `count` is `0` |
| `useCounter({ initial: 5 })` | `count` is `5` |
| `useCounter({ initial: 10, step: 5 })`, then `increment()` | `count` is `15` |
| `useCounter({ initial: 1, min: 0, max: 2 })`, `increment()` three times | `count` stays at `2` |
| `useCounter({ initial: 50, max: 10 })` | `count` starts at `10` (clamped) |
| `reset()` | back to the (clamped) `initial` |

## What to test
1. Default and custom initial value.
2. `increment` and `decrement`, with the default step and with a custom `step`.
3. The `min` and `max` limits (exactly at the limit and past it).
4. `reset`.
5. Three `increment()` calls inside one `act` add up to 3.
6. The returned functions keep the same identity after a re-render.

## How it runs
**Run tests** starts Vitest with jsdom. Use `renderHook` and `act` from `@testing-library/react`. Replace the `it.todo` entries.

> A hook is just a function that needs a component around it. `renderHook` provides that component.
