# Hardest bug you fixed

"Tell me about the hardest bug you have fixed." This is about **how you think when the answer is not obvious**, not about how clever the bug was.

## What they are testing
- A **systematic debugging process** (reproduce, isolate, hypothesise, verify).
- **Persistence** without flailing: do you change one thing at a time?
- Do you reach the **root cause** or just patch a symptom?
- Do you **prevent** repeats (tests, monitoring, docs)?
- Do you ask for help at a sensible moment?

## Task
In the **Your answer** tab, tell the story with the STAR boxes:

- **Situation**: what the symptom was, who was affected, how it showed up.
- **Task**: what you had to achieve (find the cause, restore service, ship a fix by a date).
- **Action**: the investigation steps in order, including wrong turns, and the fix.
- **Result**: the outcome and the prevention you added.

## Good bug ingredients
| Ingredient | Example |
|---|---|
| Hard to reproduce | Happened only in one browser, for some users or once in a hundred |
| Misleading symptom | UI looked wrong but the cause was stale data or a race |
| Cross-layer | Front end, API, cache and CDN all involved |
| Real cost | Lost orders, crashes, wrong totals |

## Self-check
| Check | Yes / No |
|---|---|
| I can describe the reproduction steps in two sentences | |
| I name at least one hypothesis I disproved | |
| The root cause is explained in plain words | |
| I mention what stops it happening again | |
