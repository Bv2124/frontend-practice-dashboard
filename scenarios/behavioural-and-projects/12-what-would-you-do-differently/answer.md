# What would you do differently

**Name one genuine, specific thing you would change, explain why it made sense then, and show how you already applied the lesson.** It proves you reflect and grow without being defensive or self-destructive.

## Analogy
It is like **a pilot's debrief after a flight**. Good pilots say plainly what could have been better, name the specific change for the next flight and move on. Nobody trusts a pilot who says the flight was perfect.

## Key points
- **Choose a real, moderate regret.** Not a catastrophe and not a humble brag.
- **Be specific**: "I would have written integration tests for the checkout before refactoring" beats "I would plan better".
- **Explain the context** that made the original choice reasonable: deadline, information available, team skills.
- **Separate hindsight from mistakes.** Hindsight: new information appeared later. Mistake: we had a warning and ignored it. Both are fine to discuss; show you know which is which.
- **Show the change in behaviour**: a new habit, a checklist, a tool.
- **Give a recent example** where the lesson paid off.
- **Do not blame** the team, product, or deadlines.
- **Stay proportionate**: calm, factual, a little humour allowed; no self-flagellation.

## Typical good areas for a front end developer
| Area | Example regret |
|---|---|
| Testing | Refactored a critical flow without a safety net |
| Architecture | Put server data in global client state, causing sync bugs |
| Communication | Waited too long to raise a scope risk |
| Performance | Measured too late, after features were built |
| Accessibility | Retrofitted keyboard support instead of building it in |
| Abstraction | Built a generic component before there were three use cases |
| Documentation | No decision record, so the reasoning was lost |

## Model structure
1. What I did and why it was reasonable.
2. What it cost us.
3. What I would do now.
4. Where I have already applied it.

## Worked example (generic)
**Situation.** "On a reporting dashboard project I was responsible for the data tables and filters. We had a tight deadline and I built a reusable table component with many configuration options, because I expected many teams to need it."

**Task.** "The goal was to deliver six report screens in two months, consistently and with the least repeated code."

**Action.** "At the time, building one flexible component seemed efficient. I wrote about 40 props, covering sorting, grouping, inline editing and export, before the second screen was even designed."

**Result.** "In practice the screens needed things I had not predicted, like custom row actions, and the generic API got harder to change with every exception. We spent about a week untangling it near the end. Looking back, I would build the first two screens separately and extract the shared parts only when the duplication was real. That is the rule of three in practice. Hindsight did play a part, since we did not know the requirements, but I also ignored the signal that the later screens were not designed yet. Since then I follow this on every project. On my next feature I let two similar components exist side by side for a sprint, then extracted a small shared hook, which turned out much smaller and easier to maintain than my original design."

## What to say in the interview
"On a dashboard project I built a very generic table component with around forty props before the second screen existed. When real requirements arrived, every exception made it more fragile and we lost about a week to untangling it. Today I wait for the third use before abstracting and keep the shared part small. I applied that on my next feature and the shared hook ended up a fraction of the size."

## What interviewers look for
| Signal | Strong sign |
|---|---|
| Honesty | A real mistake, not a disguised strength |
| Insight | You understand why it happened |
| Growth | You changed your behaviour |
| Balance | Not harsh on yourself, not defensive |
| Ownership | No blame on others |

## Common mistakes
- **"Nothing, it went perfectly."**
- **Fake weaknesses**: "I am a perfectionist", "I work too hard".
- **Blaming the deadline, the manager or the team.**
- **A mistake so large** that it raises hiring concerns, with no recovery story.
- **Vague answer**: "I would communicate more."
- **No lesson applied**, only regret.
- **Excessive self-criticism** that sounds insecure.

## Common follow-up questions
- Have you already changed anything because of this?
- Was it a mistake or something you could not have known at the time?
- Who else was affected, and did you talk to them about it?
- What was the biggest mistake of your career so far?
- What would the ideal version of that project have looked like?
- How do you make sure your team learns from mistakes?
