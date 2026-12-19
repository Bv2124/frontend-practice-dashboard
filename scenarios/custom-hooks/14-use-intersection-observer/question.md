# useIntersectionObserver

Write a hook that tells a component whether an element is **visible in the viewport** (or inside a scroll container), using the browser's `IntersectionObserver`. The demo uses it twice: cards that fade in the first time they scroll into view, and an infinite scroll "sentinel" at the bottom of the list.

You edit **`useIntersectionObserver.js`**. `App.js` is the demo and is already finished. Scroll the preview to test it.

## API

```js
const { ref, isIntersecting, entry } = useIntersectionObserver({
  threshold = 0,
  root = null,
  rootMargin = "0px",
  freezeOnceVisible = false,
})
```

| Part | Meaning |
|---|---|
| `ref` | A callback ref. Attach it to the element: `<div ref={ref}>`. |
| `isIntersecting` | `true` while the element is visible (according to `threshold`). Starts `false`. |
| `entry` | The latest `IntersectionObserverEntry`, or `null` before the first notification. |
| `threshold` | Number or array in `0..1`: how much of the element must be visible. |
| `root`, `rootMargin` | Same as the native options (scroll container, and margin around it). |
| `freezeOnceVisible` | When `true`, stop observing after the first time it becomes visible, so `isIntersecting` stays `true`. |

## Requirements
1. Observe the element attached via `ref`; update `isIntersecting` and `entry` on every notification.
2. Disconnect the observer when the element goes away, when options change and on unmount.
3. Do not crash when `IntersectionObserver` is missing (old browsers, server, some test runners). `isIntersecting` just stays `false`.
4. With `freezeOnceVisible`, no observer is created once the element has been seen.
5. Passing a new array literal as `threshold` on every render must not recreate the observer each render.

## Expected behaviour
| Situation | Result |
|---|---|
| Card scrolled into view | `isIntersecting` becomes `true`, card fades in |
| Same card scrolled out again (with `freezeOnceVisible`) | stays `true`, no more observing |
| Sentinel below the list enters view | next 5 items load |
| Component unmounts | `observer.disconnect()` is called |
