# Biggest performance win

**Tell a measure, diagnose, fix, verify story with a clear before and after number.** The strongest answers show the bottleneck was found with evidence, not assumed.

## Analogy
It is like **fixing a slow commute**. You do not buy a faster car first; you time each leg of the journey, find that 25 of the 40 minutes are one traffic jam, and fix that. Then you check the clock again.

## Key points
- **Start with a baseline** and the audience: "LCP of 4.1 s at the 75th percentile on mobile for our product page."
- **Profile first.** Use the browser Performance panel, Lighthouse, the Network waterfall, a bundle analyzer, React Profiler, and real user monitoring.
- **Fix in order of impact.** Typical big wins: ship less JavaScript (code splitting, dynamic import, removing a heavy dependency), optimise images (sizes, modern formats, priority on the LCP image), remove request waterfalls (parallel fetch, server rendering, prefetch), cache, virtualise long lists, avoid unnecessary re-renders.
- **Separate lab and field data.** Lab data is repeatable; field data is truth.
- **Mention trade-offs**: more complexity, cache invalidation, a library swap.
- **Protect the win**: performance budgets, a Lighthouse CI check, bundle size limit in CI, dashboards and alerts.
- **Tie to impact**: bounce rate, conversion, support tickets, search ranking.

## Model structure
1. Baseline and why it mattered.
2. Target.
3. Investigation: tool, finding, biggest bottleneck.
4. Changes in order, including one that did not help.
5. Result with the same metric.
6. Guardrails.

## Worked example (generic)
**Situation.** "Our category listing page was the main entry for mobile shoppers. Field data showed an LCP of about 4.1 s and the page shipped about 1.1 MB of JavaScript. Bounce rate on mobile was high and the product owner had flagged it."

**Task.** "I was asked to get LCP under 2.5 s without a redesign, in one sprint."

**Action.** "I recorded a throttled mobile profile and looked at the waterfall. Three things stood out. One, the hero image was a 1.8 MB file served at full width and requested late because it was set through CSS. Two, a charting library and a rich text editor were in the main bundle although only the account pages used them. Three, the product list data was fetched only after hydration, so nothing meaningful appeared until JavaScript ran. I fixed them in order of size. I switched to responsive images with proper width hints and marked the LCP image as high priority. I moved the chart and editor behind dynamic imports, which cut the initial JavaScript from about 1.1 MB to 620 KB. I moved the first page of product data to server rendering so the HTML contained real content. I also tried memoising the product cards, but the profiler showed rendering was not the bottleneck, so I reverted it to avoid extra complexity."

**Result.** "Field LCP at the 75th percentile went from 4.1 s to 2.3 s over the next two weeks, and mobile bounce rate on that page dropped by about 8%. To keep it there, I added a bundle size limit and a Lighthouse CI check to the pipeline and a weekly report of the field metrics."

## What interviewers look for
| Signal | Strong sign |
|---|---|
| Measurement | Baseline, tool and percentile named |
| Diagnosis | Biggest cost found with a profile |
| Prioritisation | Large wins first, premature tweaks avoided |
| Trade-off awareness | Complexity and risk discussed |
| Sustainability | Budgets or CI checks added |
| Business link | User or revenue effect |

## What to say in the interview
"The biggest win was on our category page, where mobile LCP was around four seconds. I profiled before touching code and found an oversized hero image, around 500 KB of JavaScript that did not belong on that route, and data that was only fetched after hydration. Fixing those took LCP to about 2.3 seconds in field data. I also tried memoisation, saw in the profiler it was not the bottleneck, and removed it. We now have a bundle budget and a CI check so it cannot slowly creep back."

## Common mistakes
- **No baseline**, so "it felt faster".
- **Only lab data** or only a single local run.
- **Optimising blindly**: wrapping everything in memo or useCallback.
- **Percentage with no context**: "I improved performance by 70%" of what?
- **Forgetting the user**: a faster number that nobody feels.
- **Ignoring regressions**: a win lost in three months.
- **Overstating**: claiming credit for a CDN or server change you did not make.

## Common follow-up questions
- How did you find the bottleneck, and what tools did you use?
- Was that lab data or real user data?
- What did you try that did not help?
- What was the trade-off or cost of your change?
- How do you stop it regressing?
- How would you approach INP versus LCP problems differently?
