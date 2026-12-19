# StrictMode double effect

This sandbox renders `<App />` inside **`<StrictMode>`** (the default `index.js`, we keep it on purpose). `Dashboard` opens a connection in `useEffect`. A header shows how many connections are open and the console logs every setup and cleanup.

## Your task
1. Predict how many connections are open right after the page loads, and what the console prints.
2. Explain why it is not `1` in the starter even though the effect "only runs once" (`[]`).
3. Fix `Dashboard` so the number is `1` after load, `0` after hiding, `1` after showing again.
4. Explain why you should not fix this by adding a "did it already run?" flag.

## What you should observe (solution)
Console after load (development only):

| # | Log |
|---|---|
| 1 | `1. effect: setup` |
| 2 | `2. effect: cleanup` (StrictMode simulated unmount) |
| 3 | `1. effect: setup` (remount) |

| Action | Open connections (solution) | Starter |
|---|---|---|
| After load | `1` | `2` |
| Hide dashboard | `0` | `2` |
| Show dashboard | `1` | `4` |

In a production build the effect runs once. StrictMode is a development tool.
