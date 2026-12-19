# A time you disagreed with a teammate or lead

**Describe a professional disagreement where you listened, brought evidence, helped the team decide, and then committed to the outcome.** The point is the process, not who was right.

## Analogy
It is like **two navigators arguing over a route**. A good pair do not shout; they pull out the map, check traffic data and agree on one route. Once the driver picks, both help the car get there, even if the navigator preferred the other road.

## Key points
- **Choose a real but low-drama case**: architecture choice, library choice, scope, estimate, code review comment, release timing.
- **Disagree with the idea, not the person.** Use "I see the risk of X" rather than "you are wrong".
- **Understand first.** Ask questions until you can restate their reasoning. Often they know a constraint you do not.
- **Make it concrete**: a short written comparison, a spike, a benchmark, a user impact estimate.
- **Pick the right forum**: one to one first, then team discussion or an architecture decision record if needed.
- **Disagree and commit.** When the decision is made, support it fully.
- **Close the loop**: check later whether the concern materialised, and be honest either way.
- **Keep the relationship**: end with how you work together now.

## Model structure
1. **Context and positions** (both sides, fairly).
2. **Why it mattered** (risk, cost, deadline).
3. **What I did**: questions, evidence, forum.
4. **Decision** and how I supported it.
5. **Outcome and lesson.**

## Worked example (generic)
**Situation.** "Our team was starting a new customer dashboard. The tech lead wanted to build the global state on a heavyweight store with strict boilerplate. I thought most of the state was server data and a lighter combination of a data-fetching cache and local state would be simpler."

**Task.** "As one of the two developers who would write most of the code, I had a real stake, and I wanted the choice to be made on facts, not on preference."

**Action.** "First I asked the lead in a one to one why he preferred the store. His reasons were fair: the team had been burned by inconsistent state patterns in a previous project, and he wanted one predictable way to do everything. I had not weighted that enough. Instead of arguing in the team meeting, I offered to spend half a day building the same two screens both ways and comparing lines of code, re-render counts and how easy it was to add a new field. I shared a short table in the team channel. The cached-server-state version had about 40% less code, but the lead's point on consistency was valid for the few genuinely client-side pieces, like the filter panel. We agreed on a hybrid: data fetching library for server data and a small store only for cross-page UI state, documented in a short decision record."

**Result.** "The lead made the final call, which was not exactly my original proposal, and I was happy to implement it. Three months later onboarding a new developer was quick because the rules were written down. The lead later asked me to write the comparison for another team, so the relationship got stronger. What I learned is to ask about the reason behind a position before I bring my own evidence."

## What if you were overruled?
"I would state my concern once, clearly and in writing if it is risky, then support the decision. If the risk later happens, I will not say 'I told you so'; I will help fix it and suggest a process change."

## What interviewers look for
| Signal | Strong sign |
|---|---|
| Respect | Fair description of the other view |
| Evidence | Prototype, data, user impact |
| Judgement | Chose the right forum and time |
| Commitment | Supported the final decision |
| Growth | Admits partly wrong or learned something |

## What to say in the interview
"We disagreed on state management for a new dashboard. I asked the lead for his reasons, which turned out to be about consistency, and I offered to build two screens both ways so we could compare real numbers. The data showed less code with a data-fetching cache but a legitimate case for a small store for UI state. We agreed on a hybrid, documented it, and I implemented it fully. It also taught me to ask 'why' before I argue."

## Common mistakes
- **"I have never disagreed with anyone."** Sounds untrue or passive.
- **Making the other person look foolish.**
- **A story where you were simply right and everyone agreed.**
- **Going over someone's head** without talking to them first.
- **Passive aggression**: complying but undermining.
- **Choosing a conflict that was really about personality.**
- **Not saying how it ended.**

## Common follow-up questions
- How did the other person describe their view?
- What if the decision had gone against you?
- Have you ever been wrong in a disagreement? What happened?
- How do you handle a disagreement with someone more senior?
- How do you disagree in a code review?
- Would you do anything differently now?
