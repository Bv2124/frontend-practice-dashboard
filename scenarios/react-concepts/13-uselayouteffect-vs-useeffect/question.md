# useLayoutEffect vs useEffect

A **Tooltip** is centered above a button. Its width is only known after it is in the DOM, so the component measures itself in an effect and then sets `left`. The first render uses `left = 0` (wrong), the second render uses the measured value (right).

## Your task
1. Open the console and click **Show**. Read the logs of the Order demo: in which order do `render`, `useEffect` and `useLayoutEffect` run? (The `useEffect` is written first in the code.)
2. The starter's tooltip measures in `useEffect`. The browser *may* paint the wrong position for one frame (a flicker) before the corrected render. Explain why and change it to `useLayoutEffect` so the user can never see the wrong frame.
3. In the solution you can compare both tooltips. Explain why `useLayoutEffect` should still be used sparingly.

## What you should observe (solution)
| Log (solution) | Meaning |
|---|---|
| `1. [useLayoutEffect] render, left = 0` | tooltip, first render (wrong position) |
| `2. [useLayoutEffect] measured width ...` | the DOM exists, the browser has not painted yet |
| `1. [useLayoutEffect] render, left = ...` | second render with the measured position |
| `3. render`, `4. useLayoutEffect ...`, `5. useEffect ...` | Order demo: the layout effect runs **before** the passive effect of the same commit, although it is written second |

* Both tooltips (`useEffect` and `useLayoutEffect`) log two renders and end up centered above their anchor.
* The difference is *when* the corrected render happens: with `useLayoutEffect` the state update is processed synchronously **before the browser paints**, so the wrong frame can never reach the screen. With `useEffect` the browser is allowed to paint first.

> In React 18, updates that come from a discrete event (like a click) often flush passive effects before paint too, so the flicker is easiest to see on slow devices or for updates triggered by timers and network responses. The guarantee only exists for `useLayoutEffect`.
