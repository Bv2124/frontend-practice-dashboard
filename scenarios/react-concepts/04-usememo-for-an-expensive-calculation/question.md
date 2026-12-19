# useMemo for an expensive calculation

`App` counts prime numbers below a limit (a deliberately slow trial-division loop). It also has an unrelated **theme toggle**. Every render shows how many times the calculation ran.

## Your task
1. Click **Toggle theme** three times. How many times did the calculation run? Why?
2. Use `useMemo` so the calculation only runs when `limit` changes.
3. Verify: toggling the theme must not run it again, changing the limit must.

## What you should observe (solution)
| Action | Calculation runs |
|---|---|
| Page loads | `1` |
| Toggle theme x3 | `1` (unchanged) |
| Pick limit `300000` | `2` |
| Toggle theme again | `2` |

In the starter the same sequence gives `1, 4, 5, 6`.

> Memoization is an optimisation, not a feature: React may discard cached values in the future, so the code must still be correct without it.
