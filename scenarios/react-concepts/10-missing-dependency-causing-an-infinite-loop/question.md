# Missing dependency causing an infinite loop

`Results` searches a fake API (`fakeApi.js`, 300 ms delay) for products in a category. The effect depends on an `options` object that is created in the component body.

> The starter has a **safety breaker**: after 12 runs the effect stops, so your browser tab survives. Without it, this loop would run forever.

## Your task
1. Open the console and watch **effect runs**. Predict how high it goes.
2. Explain why the effect keeps re-running even though `category` never changes.
3. Fix it so the effect runs **once on mount and once per category change**. Use primitive dependencies (build the object inside the effect). Add a cleanup so an outdated response is ignored.
4. Mention the second way to cause this bug (effect with no dependency array that sets state).

## What you should observe (solution)
| Action | Effect runs |
|---|---|
| Page loads | `1` |
| Pick another category | `2` |
| Wait 5 seconds | still `2` (no loop) |

The badge is read while rendering, so it shows the count after the next response arrives (about 300 ms later). In the starter it climbs every 300 ms, up to `12` on screen, and the console shows run `#13` plus the breaker warning.
