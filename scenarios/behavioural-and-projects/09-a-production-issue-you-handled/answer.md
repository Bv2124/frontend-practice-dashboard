# A production issue you handled

**Walk through a real incident in the order detect, mitigate, diagnose, fix, prevent, with calm communication and a blameless lesson.** The strongest signal is that you stopped the user impact first.

## Analogy
It is like **a burst pipe in a house**. First you turn off the water at the main valve (rollback or feature flag), then you tell the family, then you find the hole, and only after that do you repair it and decide whether to replace the old pipes (prevention).

## Key points
- **Mitigate first.** Rolling back a deploy or turning off a feature flag is usually faster and safer than debugging live.
- **Size the impact**: how many users, which regions or browsers, since which release, any data at risk.
- **Roles**: one person leads, one investigates, one communicates. If solo, say what you delegated or escalated.
- **Communicate on a schedule**: an initial notice, updates every 15 to 30 minutes, a resolved message. Be specific and factual.
- **Use evidence**: error tracking, logs, release diff, dashboards, reproduction in staging.
- **Fix with care**: a small hotfix, a test that reproduces the problem, a staged rollout.
- **Blameless post-mortem**: timeline, root cause, contributing factors, what went well, action items with owners.
- **Prevention**: tests, alerts, feature flags, canary releases, runbooks, better review checklists.

## Model structure
1. Detection (how and how fast).
2. Impact assessment.
3. Mitigation, with the time.
4. Root cause.
5. Permanent fix.
6. Communication.
7. Post-mortem action items.

```mermaid
sequenceDiagram
  participant M as Monitoring
  participant Me as On-call developer
  participant T as Team and support
  participant P as Production
  M->>Me: Alert: error rate up after deploy
  Me->>T: Incident opened, impact sizing
  Me->>P: Roll back release
  P-->>Me: Errors back to normal
  Me->>T: Mitigated, investigating
  Me->>P: Staged hotfix with test
  Me->>T: Resolved, post-mortem scheduled
```

## Worked example (generic)
**Situation.** "Shortly after a Friday afternoon release of our web shop, the error tracker showed a spike in client-side exceptions on the checkout page, and support started getting messages that the Pay button did nothing. Roughly one in four checkout attempts were failing."

**Task.** "I was the on-call developer and had shipped part of that release, so I took the lead on the incident."

**Action.** "I opened an incident channel and posted a one line status: checkout failing for some users since the 15:10 release, investigating. I did not start by reading code. The first question was whether the release was the cause. The errors started within a minute of the deploy and the release contained a change to the payment form, so I rolled back to the previous version. The error rate went back to normal within about 6 minutes of the first alert, and I posted that checkout was restored. Then I diagnosed in staging. The stack trace pointed at a validation helper reading a field of an address object that was missing for customers who pay with saved cards. Our tests used a full address fixture, so they had never covered that path. I wrote a failing test using a saved-card customer, fixed the null handling, reviewed it with a colleague and re-released through a canary to 5% of users, then to everyone, watching the error rate. I updated the channel at every step."

**Result.** "Customer impact lasted about 25 minutes, with a rough count of 60 failed checkouts, which finance contacted to recover. In the blameless post-mortem we found three contributing factors: missing saved-card test data, no canary stage for the checkout, and a Friday afternoon release. The actions were adding the fixtures and a contract test, introducing a staged rollout for checkout, and a rule of no risky releases after 15:00 on Fridays without a flag. Nobody was blamed; the discussion was about our process."

## What interviewers look for
| Signal | Strong sign |
|---|---|
| Priorities | Mitigation before root cause |
| Calm | A sequence, not panic |
| Communication | Clear, regular updates |
| Technical depth | Used logs, traces, a repro and a test |
| Systems thinking | Several contributing factors, not one culprit |
| Follow-through | Action items that were completed |

## What to say in the interview
"After a release, checkout errors spiked and about a quarter of payments were failing. As on-call I opened an incident channel, rolled back within a few minutes, and confirmed that errors normalised. Then I reproduced it in staging with a saved-card customer, wrote a failing test, fixed the null check and released through a canary. In the blameless review we added fixtures, a staged rollout for checkout, and a no-risky-Friday-release rule."

## Common mistakes
- **Debugging live while users are still affected.**
- **No communication**, leaving stakeholders guessing.
- **Blaming a person** ("the intern's change").
- **Fixing the symptom only** and adding no test.
- **No numbers**: no timeline, no user count.
- **Hero story**: you alone saved the day, which suggests no team or process.
- **Never admitting your own part** if you shipped the bug.

## Common follow-up questions
- Why did you roll back instead of fixing forward?
- How did you know how many users were affected?
- How did you decide when it was safe to re-release?
- What did you communicate and to whom?
- What changed in your process afterwards?
- Have you been on call? How do you prepare for it?
