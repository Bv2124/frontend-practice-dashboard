# Walk me through your latest project

**A structured 2 to 3 minute tour of one real system: problem, architecture, your part, outcome.** It is the single most important behavioural answer for a developer, because every technical follow-up is drawn from it.

## Analogy
It is a **guided tour of a building you helped build**. You start at the front door (why the building exists), show the floor plan (architecture), then stop at the one room where you did the wiring (your contribution) and let visitors ask about it.

## Key points
- **Lead with the problem**, then the solution. "Support agents were spending 20 minutes per ticket searching three tools" beats "It was a React and Node app".
- **Use a 5 box structure**: context, architecture, your part, a hard decision, results.
- **Say "I" and "we" deliberately.** "We chose Postgres; I designed the sync job that fed it."
- **Be the one who controls depth.** Give the 30 second overview, then say "I can go deeper on the data sync or the UI performance, which would you prefer?"
- **Prepare the diagram in your head**: browser, edge or CDN, API, database, queue, third parties. Be able to walk one request through it.
- **Know your numbers**: users, requests, data size, page weight, team size, sprint length, bug counts.
- **Choose a project you can defend for 20 minutes.** Prefer one where you made decisions over the biggest brand name.

## Model structure
1. **Context (20 s)**: what the product is, who uses it, team size, your role.
2. **Architecture (40 s)**: the main pieces and how a request flows.
3. **My part (40 s)**: the features or modules you owned end to end.
4. **One hard problem or decision (40 s)**: options, what you picked, why.
5. **Result and reflection (20 s)**: numbers, what you would change.

```mermaid
flowchart LR
  U[Browser: Next.js UI] --> A[API: Node route handlers]
  A --> D[(Postgres)]
  A --> Q[Queue: email and export jobs]
  A --> P[Payment provider]
  U --> C[CDN: images and static assets]
```

## Worked example (generic)
**Situation.** "My latest project was an internal returns portal for an online retailer. About 40 support agents used it daily to process roughly 1,500 returns a week. The team was five engineers: three front end, two back end. I was a front end developer working in React, TypeScript and Next.js against a Node API and Postgres."

**Task.** "The old process was a spreadsheet plus an email thread. My responsibility was the agent-facing return workflow: searching an order, choosing items, validating the policy rules and issuing a label."

**Action.** "The browser talks to a Node API through route handlers. The API reads orders from Postgres and calls a shipping provider for labels. I owned the multi-step return form. The hard part was that policy rules changed per product category, so hard-coding them in components would have meant a deploy for every rule change. I proposed a rules object returned by the API and a small evaluator in the UI that renders the allowed reasons and shows a live validation message. I compared that with validating only on the server, but agents then learned about problems only after submitting, so I kept both: instant feedback in the UI, authoritative validation on the server. I also added React Query for caching order lookups so agents switching between tickets did not refetch."

**Result.** "Average handling time dropped from about 9 minutes to about 4. Policy rule changes went from a two day release to a config change. If I did it again I would add contract tests between the rules payload and the evaluator earlier, because we shipped one bug where the two disagreed."

## What interviewers look for
| Signal | What a strong answer shows |
|---|---|
| Ownership | A clear boundary of what you built and decided |
| Communication | A story with order, no jargon dumps |
| Depth | You can go two or three levels down on one area |
| Judgement | You name alternatives you rejected and why |
| Honesty | You admit what did not go well |
| Business sense | You tie work to users or money or time |

## What to say in the interview
"Let me give you a 30 second overview and then you can steer me. It was an internal returns portal used by about 40 agents. I was one of three front end developers and I owned the return workflow form and its validation. The interesting part was keeping policy rules out of the code so they could change without a deploy. I would be happy to go deeper on that, on the caching, or on how we tested it."

## Common mistakes
- **Tech-stack recital**: five minutes of library names with no problem statement.
- **Describing the whole company** instead of your project.
- **Hiding behind "we"**: the interviewer cannot tell what you did.
- **Claiming everything**: when asked a follow-up on a part you did not build, you are caught.
- **No numbers or no outcome**: the story just stops.
- **Choosing a project you barely remember.** Re-read your own code and PRs the night before.
- **Never mentioning a downside**, which sounds rehearsed.

## Common follow-up questions
- What was your exact contribution, and what did the rest of the team do?
- Why that architecture and not the alternative (monolith vs services, REST vs GraphQL)?
- How would it behave at ten times the load?
- How did you test it, deploy it and monitor it?
- What was the riskiest part and how did you reduce the risk?
- What would you do differently?
