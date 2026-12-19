# Biggest performance win

"What is the biggest performance improvement you have made?" For front end roles this is close to guaranteed. The interviewer wants proof you **measure before you optimise** and that you understand why things are slow.

## What they are testing
- A **measure, find, fix, verify** loop rather than guessing.
- Knowledge of **web vitals** (LCP, INP, CLS), bundle size, rendering cost, network waterfalls.
- **Business awareness**: why this speed mattered to users.
- Judgement about **trade-offs** (complexity added vs. gain).

## Task
In the **Your answer** tab write the story with the STAR boxes:

- **Situation**: the slow thing, who noticed, the baseline number.
- **Task**: your goal (for example, LCP under 2.5 s on mid-range mobile).
- **Action**: how you profiled, what you found, what you changed, in order of impact.
- **Result**: before and after with the same metric, plus how you guard it now.

## Metrics cheat sheet
| Symptom | Likely metric | Common causes |
|---|---|---|
| Blank screen for long | LCP, FCP | Big bundle, render-blocking CSS, huge hero image, slow API |
| Click feels laggy | INP | Long tasks, heavy re-renders, big lists, sync work on the main thread |
| Content jumps | CLS | Images without dimensions, late fonts, injected banners |
| Slow route changes | Custom timing | Waterfall fetches, no prefetch, heavy components |

## Self-check
| Check | Yes / No |
|---|---|
| I state a before and after number with the same tool | |
| I explain how I found the bottleneck | |
| I mention one idea that did not work | |
| I say how it is protected from regressing | |
