# useMediaQuery

Write a hook `useMediaQuery(query)` that returns `true` while the browser matches a CSS media query and re-renders the component when the answer changes. The demo uses it in three places: a responsive nav, a breakpoint badge and a "motion and colour preferences" card.

You edit **`useMediaQuery.js`**. `App.js` is the demo and is already finished. Resize the preview pane (or change your OS theme) to see it react.

## API

```js
useMediaQuery(query: string): boolean
```

| Argument / result | Meaning |
|---|---|
| `query` | Any CSS media query string, e.g. `"(max-width: 600px)"`, `"(prefers-color-scheme: dark)"`. |
| returns | `true` if it matches right now, otherwise `false`. |

## Requirements
1. The first render already returns the correct value in the browser (no flash of the wrong layout).
2. When the browser window or user preference changes, the component re-renders with the new value.
3. When `query` changes, the hook starts listening to the new query and stops listening to the old one.
4. The listener is removed on unmount.
5. It must not throw when `window` or `window.matchMedia` is missing (server rendering, old test runners). Return `false` there.

## Expected behaviour
| Situation | `useMediaQuery("(max-width: 600px)")` |
|---|---|
| Window 500 px wide | `true` |
| User drags it to 800 px | re-renders, becomes `false` |
| Rendered on the server | `false` and no crash |
| Component unmounts | the `change` listener is removed |
