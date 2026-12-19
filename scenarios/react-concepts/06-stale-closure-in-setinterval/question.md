# Stale closure in setInterval

A clock should count up by 1 every second, and a **+10** button adds 10 manually. The first clock uses `setInterval` inside `useEffect(..., [])` and `setCount(count + 1)`.

## Your task
1. Run it. Click **+10** twice. Predict the value after the next tick.
2. Read the console: what does the interval think `count` is?
3. Fix the second clock ("Fixed") using a **functional update**.
4. (Bonus) Make the interval able to *read* the latest count without recreating it, using a ref.

## What you should observe (solution)
| Clock | Behaviour |
|---|---|
| Stale | `1`, then stuck at `1`. After **+10** it shows `11`, then the next tick sets it back to `1` (console: "closure thinks count = 0") |
| Functional | counts `1, 2, 3...` and **+10** works and the next tick continues from the new value (for example `3` + 10 = `13`, then `14`) |
| Ref | same as functional, and the console shows the latest value read from the ref |
| Deps `[count]` | correct, but the interval is cleared and recreated on every change (see console) |
