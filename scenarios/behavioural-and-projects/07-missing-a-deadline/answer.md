# Missing a deadline

**Own a real miss, show how you communicated and limited the damage, and prove you changed how you plan.** Interviewers trust people who handle failure well more than people who claim they never fail.

## Analogy
It is like **a train driver who sees a signal fault**. The professional radios control early so other trains can be rerouted. The bad version is arriving late and silent, after the passengers have already missed their connections.

## Key points
- **Pick a genuine miss** of moderate size. Not a disaster, not a trivial slip.
- **No excuses and no blame.** Explain causes, but own your share, usually estimation, communication or saying yes too quickly.
- **Highlight early warning**: when you realised, whom you told and what you offered (options, not just bad news).
- **Offer options**: cut scope, move the date, add help, ship behind a feature flag in stages.
- **Prioritise**: protect the part of the scope that gives users the most value.
- **Show the fix to the system**: smaller slices, spikes for unknowns, buffers, daily progress check-ins, a risk review at 50% of the time.
- **Be quantified**: "two days late" versus "a week late, with two features cut".

## Model structure
1. What was due and why it mattered.
2. What I committed to and the basis of my estimate.
3. What went wrong (root cause, honestly).
4. The moment I knew, and what I said and to whom.
5. How we limited the damage.
6. What I changed, with evidence it worked.

## Worked example (generic)
**Situation.** "I committed to deliver a bulk CSV import screen for an admin tool in three weeks, because a customer was waiting for it. I estimated by comparing it to an earlier upload form."

**Task.** "I owned the front end and the integration with the upload API."

**Action.** "The mistake was my estimate: I counted the happy path only. During week two I found that real customer files had inconsistent encodings, extra columns and rows with partial errors, and the product wanted row level error reporting rather than a single failure message. I saw that I would need about one more week. I told my lead the same day, not at the end of week three. I brought a written summary: what was done, what was new, and three options: move the date by a week; ship on time with file level errors only and row-level reporting in a follow up; or add a second developer for the error table. We chose the second option and talked to the customer so the expectations were clear. I delivered the core import on time with a clear 'what is not included yet' note, and the row-level report five days later."

**Result.** "The customer started using it on time and the follow up arrived within a week. I changed three habits: I now list unknowns and run a one day spike on the riskiest one before committing to a date, I add an explicit line for error handling and empty states in every estimate, and I check my forecast at the halfway point against the plan. My next two estimated features landed within a day of the plan."

## What interviewers look for
| Signal | Strong sign |
|---|---|
| Accountability | "My estimate missed X" rather than "requirements changed" |
| Communication | Early, specific, with options |
| Pragmatism | Protected core value, cut non-essentials |
| Learning | A named habit change with evidence |
| Calm | No drama, no blame |

## What to say in the interview
"I missed a deadline on a bulk import feature because I estimated only the happy path. When real files turned out to be messy, I told my lead that same day with three options. We shipped the core on time and the row-level error report a week later. Since then I spike the riskiest unknown before committing to a date, and I always estimate error handling and empty states explicitly."

## Common mistakes
- **"I never missed one"** or the fake failure: "I finished a day early but worked weekends."
- **Blaming others**: product, design, QA, the backend team.
- **No early warning**: the interviewer sees a repeating pattern of silence.
- **No change afterwards.**
- **Hero culture**: "I worked every night to make it", which signals poor planning.
- **A miss caused by something outside your control** and no part you could own.

## Common follow-up questions
- When did you first suspect you would miss it?
- Who did you tell and what did you say?
- What did you cut, and who decided?
- How do you estimate now?
- What do you do when you think a deadline is unrealistic from the start?
- Have you missed another deadline since then?
