# What are your accomplishments (and follow-ups on each)

**Choose two or three accomplishments with measurable impact, state them in one breath, then be ready to defend each one under questioning.** The first answer is easy; the follow-ups are the real interview.

## Analogy
Accomplishments are **items in a shop window**. The window shows the best three. Customers (interviewers) will walk in and ask to pick one up and look at the price tag, the materials and who made it. If it is not really yours, it will not survive handling.

## Key points
- **Prepare a "brag sheet" before the interview**: 5 to 8 achievements from the last 2 years, each with Situation, Action, Result and one number. Pick the 2 or 3 that fit the job.
- **Use the formula: verb + what + how much + how.** "Reduced checkout page load from 4.2 s to 2.6 s by splitting the bundle and lazy loading the payment widget."
- **Impact over activity**: users, money, time, errors, onboarding days.
- **If you have no hard number, use a before/after or a scale**: "Onboarding a new developer went from a week to two days because I wrote and tested the setup script."
- **State your role precisely.** "I led" and "I contributed" are different claims and will be checked.
- **Mix categories** so you do not sound one-dimensional.
- **Expect the three standard follow-ups**: how, why that way, what went wrong.

## Worked example (generic): three accomplishments
**1. Performance.** "I cut the product listing page's Largest Contentful Paint from about 4 seconds to about 2.5. I profiled with the browser performance panel, found that a 300 KB charting library was loaded on every page, moved it behind a dynamic import and sized the hero images correctly. Organic traffic landing on that page improved its conversion slightly, and the support team stopped getting complaints about slow loads on mobile."

*Follow-up: how did you measure it?* "Lab numbers from Lighthouse in CI to catch regressions, and real user field data from our monitoring tool. I compared the two weeks before and after, and checked that traffic mix had not changed."

*Follow-up: why that approach?* "Profiling showed JavaScript was the bottleneck, not the server. I considered server rendering the whole page but it would have been a much bigger change for a smaller gain."

*Follow-up: what went wrong?* "The first lazy loaded chart caused a layout jump, which hurt CLS. I added a fixed-height placeholder."

**2. Delivery.** "I migrated the settings area from a legacy form library to React Hook Form with schema validation, one page at a time behind a feature flag, with no downtime. It took three sprints and let us delete roughly 2,000 lines of duplicated validation."

**3. Team.** "I wrote a short component contribution guide and set up Storybook examples for our ten most used components. New joiners shipped their first UI change in their first week rather than their third."

## What interviewers look for
| Signal | Strong sign |
|---|---|
| Impact | Quantified outcome tied to users or business |
| Ownership | Clear verbs like designed, diagnosed, led |
| Rigour | You can say how the result was measured |
| Self-awareness | You mention a mistake or trade-off |
| Relevance | The accomplishments fit this job's problems |

## What to say in the interview
"Three things I am proud of. First, I cut the main listing page load from about four seconds to two and a half by profiling, finding an oversized library and fixing image sizes. Second, I led a staged migration of our forms to schema validation with no downtime. Third, I wrote the onboarding guide that got new developers shipping in their first week. I can go into any of them, which would you like?"

## Common mistakes
- **Generic claims**: "I am a fast learner and a team player" with no proof.
- **Effort as achievement**: "I worked late for a month" shows a planning problem, not a win.
- **Taking all the credit** for team work, then failing the follow-up.
- **Numbers you cannot explain.** If you say 40%, you must know the baseline and the tool.
- **All three accomplishments are the same type**, or all from a decade ago.
- **Listing tools** instead of outcomes.
- **No failure story** in the follow-up. Perfect stories sound invented.

## Common follow-up questions
- How exactly did you measure that improvement?
- What was the first thing you tried that did not work?
- What was your part and what did others do?
- What would have happened if you had not done it?
- Is there anything you would do differently?
- Which of these are you most proud of and why?
