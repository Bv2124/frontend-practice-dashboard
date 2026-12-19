# useDebounce

Write `useDebounce(value, delay)`, a hook that returns a copy of `value` that only updates after the value has stopped changing for `delay` milliseconds.

## API
```js
const debouncedValue = useDebounce(value, delay = 500);
```

| Part | Type | Meaning |
|---|---|---|
| `value` | any | The fast changing input (for example text from a search box) |
| `delay` | `number` (ms, default `500`) | Quiet time required before the new value is released |
| return | same type as `value` | The settled value. On the first render it equals `value` |

## Behaviour (delay = 500)
| Time (ms) | Input `value` | Returned value |
|---|---|---|
| 0 | `""` | `""` (first render, immediate) |
| 100 | `"r"` | `""` |
| 250 | `"re"` | `""` |
| 400 | `"rea"` | `""` |
| 900 | `"rea"` | `"rea"` (500 ms after the last change at 400) |
| 1000 | `"reac"` | `"rea"` |
| 1500 | `"reac"` | `"reac"` |

## Requirements
1. Hook in `useDebounce.js`, named export.
2. Only the **last** value inside a burst of changes is released.
3. The timer is **cleaned up** on every change and on unmount (no state update after unmount).
4. The demo uses the hook in **two places**: a search box (counts "API calls") and an autosave textarea (counts "saves"). Compare the raw and the debounced counts.
