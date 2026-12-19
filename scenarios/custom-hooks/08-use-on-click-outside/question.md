# useOnClickOutside

Write `useOnClickOutside(ref, handler)`, a hook that calls `handler` when the user presses the mouse (or touches the screen) **outside** the element referenced by `ref`.

## API
```js
const ref = useRef(null);
useOnClickOutside(ref, (event) => close());
return <div ref={ref}>...</div>;
```

| Part | Meaning |
|---|---|
| `ref` | A ref object attached to the element to protect |
| `handler(event)` | Called with the original event for outside presses |
| return | nothing |

## Behaviour
| Action | `handler` called? |
|---|---|
| Press inside the element | No |
| Press on a child of the element | No |
| Press anywhere else on the page | Yes |
| Touch outside on a phone (`touchstart`) | Yes |
| After unmount | No (listeners removed) |
| Parent re-renders with a new inline arrow handler | The latest handler is used, listeners are **not** re-attached |
| `ref.current` is `null` (not mounted yet) | Ignored, no crash |

## Requirements
1. Hook in `useOnClickOutside.js`, named export.
2. Listen on `document` for `mousedown` and `touchstart`; clean up both.
3. Always call the **latest** handler without re-subscribing every render.
4. The demo reuses it in **two components**: a dropdown menu and a modal (clicking the backdrop closes it).
