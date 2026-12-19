# Working with unclear requirements

**Turn ambiguity into agreed, testable assumptions by asking about the goal, writing assumptions down and showing something small early.** Never silently guess and never wait idly.

## Analogy
It is like **a tailor measuring before cutting**. A vague "make me a suit" gets questions about occasion, fit and budget, then a rough pinned version to try on, and only then the final stitching. Cutting expensive cloth on a guess ends in an expensive mistake.

## Key points
- **Ask about the problem before the solution.** "Who is this for and what are they trying to do?" often reveals the real need.
- **Define success**: a metric, a user behaviour or an acceptance example.
- **Write assumptions and open questions** in the ticket or a short doc and ask the owner to confirm or correct them.
- **Use examples** ("if a user has 3 failed payments, what should they see?") because examples expose gaps that abstract statements hide.
- **Slice the work**: start with the part that is clear and valuable, leave a seam for the unclear part.
- **Prototype or demo early**: a clickable mock or a thin vertical slice costs hours, not weeks.
- **Make decisions reversible**: feature flags, simple data models, no premature abstractions.
- **Keep a decision log** so changes are traceable and the team stays aligned.
- **Accept some ambiguity**: when the owner cannot decide yet, choose the lowest regret option and tell everyone.

## Model structure
1. The vague request.
2. Questions asked and to whom.
3. Assumptions written down.
4. Early artefact shown (wireframe, demo, slice).
5. Feedback and change.
6. Result and lesson.

```mermaid
flowchart LR
  V[Vague request] --> Q[Ask about goal and users]
  Q --> A[Write assumptions]
  A --> P[Show a small slice]
  P --> F{Feedback}
  F -->|changes| A
  F -->|agreed| B[Build the rest]
```

## Worked example (generic)
**Situation.** "A product manager asked me to 'add notifications' to a project management app. There was no design, no list of events and a release target six weeks away."

**Task.** "I was the only front end developer on the feature and had to deliver something useful without building a notification system that nobody wanted."

**Action.** "I started with questions: what problem are we solving, who complains today, and what is the one situation where a missed update costs most? The answer was that people missed task assignments and comments mentioning them. I wrote a half page of assumptions: only in-app notifications for the first release, only two event types, a bell icon with an unread count, no email or push, and read state stored per user. I sent it to the product manager and the back end lead and asked them to correct anything. The back end lead pointed out that the existing activity feed API could supply the data, which saved a new service. In week one I built a clickable prototype with fake data and demoed it to three real users. They wanted a 'mark all read' action and hated a popup that interrupted them. I changed the design before writing the production code. I shipped behind a feature flag to 10% of users first."

**Result.** "We released on time with two event types. A month later, the product manager added email digests using the same data model without a rewrite. The prototype step saved at least a week of rework, and I now put an 'assumptions and open questions' section at the top of every ticket I pick up."

## What if nobody can answer?
"I pick the option that is cheapest to change, record it as an assumption with a name and a date, tell everyone, and revisit when the first real data or feedback arrives."

## What interviewers look for
| Signal | Strong sign |
|---|---|
| Questions | About goals, users, success, constraints |
| Structure | Assumptions documented and confirmed |
| Speed | Early demo or slice |
| Collaboration | Talked to design, back end and users |
| Adaptability | Changed course on feedback without frustration |

## What to say in the interview
"When I get a vague request, I first ask what problem it solves and how we will know it worked. Then I write down my assumptions and open questions and get them confirmed. For a vague notifications request I did exactly that, built a small clickable prototype in week one, and real users changed the design before I wrote production code. We shipped on time and the model extended to email later."

## Common mistakes
- **Building in silence** on guesses, then a surprise at the demo.
- **Waiting** for perfect requirements.
- **Only asking about the UI** and never about the goal.
- **Asking everything at once**, overwhelming the stakeholder.
- **No written record**, so the assumptions are "remembered" differently later.
- **Over-engineering for every possible future** instead of keeping it reversible.
- **Blaming product** for being vague.

## Common follow-up questions
- What was the first question you asked?
- What do you do when the stakeholder is unavailable or cannot decide?
- How do you handle requirements that change mid-sprint?
- How do you say no or push back on scope?
- What is the cheapest way to validate an idea before building it?
- How do you document decisions?
