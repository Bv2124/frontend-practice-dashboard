# useThrottle

Write `useThrottle(value, interval)`, a hook that returns a copy of `value` that updates **at most once per `interval` ms**, but never loses the latest value.

## API
```js
const throttledValue = useThrottle(value, interval = 1000);
```

| Part | Type | Meaning |
|---|---|---|
| `value` | any | Fast changing input (slider, mouse position, scroll offset) |
| `interval` | `number` (ms, default `1000`) | Minimum time between two released values |
| return | same type as `value` | The rate limited value; first render returns `value` |

## Behaviour (interval = 1000, value changes every 100 ms from `0` to `20`)
| Time (ms) | Input | Returned |
|---|---|---|
| 0 | `0` | `0` |
| 100 to 900 | `1` .. `9` | `0` (inside the window) |
| ~1000 | `10` | `10` (window ended, latest value released) |
| 1100 to 1900 | `11` .. `19` | `10` |
| ~2000 | `20` | `20` |
| input stops at `20` | `20` | `20` (the **last** value is never lost) |

## Requirements
1. Hook in `useThrottle.js`, named export.
2. At most one update per `interval`, and the **final** value is always delivered (trailing edge).
3. Clean up pending timers on change and on unmount.
4. The demo uses it twice: a **slider** and a **mouse position** tracker. Compare how many times the raw and the throttled values changed.

> Debounce waits for silence. Throttle guarantees a steady pace.
