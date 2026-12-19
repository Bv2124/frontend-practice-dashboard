# useCounter

Write a reusable `useCounter` hook with optional bounds and step, then use it in two components with different settings.

## API
```js
const { count, increment, decrement, reset, set } = useCounter(initialValue = 0, options);
// options = { min = -Infinity, max = Infinity, step = 1 }
```

| Part | Meaning |
|---|---|
| `count` | Current number, always inside `[min, max]` |
| `increment()` | Adds `step`, clamped to `max` |
| `decrement()` | Subtracts `step`, clamped to `min` |
| `reset()` | Goes back to `initialValue` (clamped) |
| `set(n)` | Sets `n` (clamped). Also accepts an updater `set(c => c * 2)` |

## Behaviour
| Hook call | Actions | `count` |
|---|---|---|
| `useCounter()` | `increment()` x3 | `3` |
| `useCounter(0, { step: 5 })` | `increment()` x2 | `10` |
| `useCounter(8, { max: 10 })` | `increment()` x5 | `10` (stops at max) |
| `useCounter(1, { min: 0 })` | `decrement()` x3 | `0` (stops at min) |
| `useCounter(5)` | `set(100)` then `reset()` | `5` |
| `useCounter(50, { max: 10 })` | none | `10` (initial value is clamped) |
| `useCounter()` | `increment(); increment();` in one handler | `2` (no stale reads) |

## Requirements
1. Hook in `useCounter.js`, named export.
2. All four actions keep the **same identity** while the options do not change.
3. The demo `App.js` uses the hook twice: a **cart quantity** (min 1, max 5) and a **score** (step 10). Both must work independently.
