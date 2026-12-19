# Functional setState

Two counters sit side by side. The **Direct** one uses `setCount(count + 1)`, the **Functional** one should use `setCount(c => c + 1)`. Each has two buttons:

* **+3 in one click**: calls the setter three times in a row.
* **+1 after 1 s**: schedules the update with `setTimeout`. (Click it three times quickly.)

## Your task
1. Predict the result of each button before clicking.
2. Run the Direct column and confirm. Open the console.
3. Fix the Functional column so it behaves correctly. In the starter its handlers are still copies of the direct ones.
4. Explain *why* the direct version fails in both cases.

## What you should observe (solution), starting from 0 and pressing Reset between rows
| Action | Direct | Functional |
|---|---|---|
| **+3 in one click** | `1` | `3` |
| **+1 after 1 s**, clicked 3 times within a second | `1` | `3` |
