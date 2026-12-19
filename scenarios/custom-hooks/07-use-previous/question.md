# usePrevious

Write `usePrevious(value)`, a hook that returns the value `value` had during the **previous render**.

## API
```js
const previous = usePrevious(value);
```

| Part | Meaning |
|---|---|
| `value` | Any value (state, prop, derived data) |
| return | The `value` from the previous render, `undefined` on the first render |

## Behaviour
| Render # | `value` | `usePrevious(value)` |
|---|---|---|
| 1 | `0` | `undefined` |
| 2 | `1` | `0` |
| 3 | `5` | `1` |
| 4 (re-render caused by something else, value still `5`) | `5` | `5` |

> Row 4 matters: "previous render" means the last render, not "the last different value". The demo shows this on purpose.

## Requirements
1. Hook in `usePrevious.js`, named export.
2. Use `useRef` plus `useEffect`. Do **not** store it in state (that would cause an extra render).
3. The demo uses the hook in **two places**: a counter that shows "was X, now Y" and a price ticker that shows an up or down arrow.
