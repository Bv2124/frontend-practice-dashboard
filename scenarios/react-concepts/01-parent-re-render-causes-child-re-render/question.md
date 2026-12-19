# Parent re-render causes child re-render

The app below has three panels. Each panel has a button that increments a counter and a **Child** that does not use the counter at all. Every child shows how many times it has rendered (a `useRef` counter) and logs to the console.

## Your task
1. **Predict** first: you click the button in Panel A five times. What does the `Child A` badge show?
2. Click and check your prediction (open the console panel too).
3. Fix **Panel B** so `Child B` does **not** re-render when its sibling button is clicked. Use *state colocation* (move the state down).
4. Fix **Panel C** so `Child C` does **not** re-render. Use the *children as props* pattern.

## What you should observe (solution)
| Panel | Click the button 5 times | Child badge |
|---|---|---|
| A (naive) | state lives in the same component as the child | `6` (1 mount + 5 re-renders) |
| B (state moved down) | state lives in `ClickButton`, a sibling of the child | `1` |
| C (children pattern) | state lives in `ClickCounter`, child is passed as `children` | `1` |

> The render counter is a `useRef` that is incremented while rendering. It is a debugging trick for this demo, not something to ship. The demo runs **without StrictMode** so counts are not doubled.
