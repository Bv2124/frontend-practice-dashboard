# Counter with step and reset

Build a small counter component.

## Requirements
1. Show the current count (starts at `0`).
2. **+** adds the step, **−** subtracts the step.
3. A number input sets the **step** (default `1`).
4. **Reset** sets the count back to `0` (and the step back to `1`).
5. The count must never show `NaN`, even if the step input is cleared.

## Expected behaviour
| Action | Result |
|---|---|
| Click **+** three times | count = `3` |
| Set step to `5`, click **+** | count = `8` |
| Click **Reset** | count = `0`, step = `1` |

> This is a warm-up. Interviewers use it to check that you know state, controlled inputs and event handlers.
