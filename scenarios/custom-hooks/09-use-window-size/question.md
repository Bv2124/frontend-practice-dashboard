# useWindowSize

Write `useWindowSize()`, a hook that returns the current browser window size and re-renders the component when the window is resized.

## API
```js
const { width, height } = useWindowSize();
```

| Part | Meaning |
|---|---|
| `width` | `window.innerWidth` in pixels |
| `height` | `window.innerHeight` in pixels |

## Behaviour
| Situation | Result |
|---|---|
| First render in the browser | The real size, for example `{ width: 1280, height: 720 }` |
| User resizes the window to 800 x 600 | Component re-renders with `{ width: 800, height: 600 }` |
| Server side rendering (no `window`) | `{ width: 0, height: 0 }` and **no crash**, corrected after mount |
| Unmount | The resize listener is removed |
| Two components use the hook | Each has its own state and its own listener, both stay correct |

## Requirements
1. Hook in `useWindowSize.js`, named export.
2. Never touch `window` during render on the server: guard with `typeof window !== "undefined"`.
3. Clean up the listener.
4. The demo uses the hook in **two components**: a size readout and a responsive layout label (mobile, tablet, desktop). Resize the preview pane to see both change.
