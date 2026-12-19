# Hardest bug you fixed

**Tell a debugging story as a sequence of hypotheses, evidence and a root cause, then show what you did to prevent it.** The interviewer is hiring your method, not the specific bug.

## Analogy
Debugging is **detective work**. You do not arrest the first suspect; you gather evidence, rule suspects out one by one, and only name the culprit when you can reproduce the crime.

## Key points
- **Pick a bug that taught you something**: intermittent, timing based, environment specific, or with a misleading symptom.
- **Make the symptom concrete**: "About 2% of users saw an empty cart after login."
- **Describe the method**: reproduce, shrink the case, form a hypothesis, test it, change one thing at a time.
- **Mention tools naturally**: browser devtools, network tab, source maps, logs, breakpoints, git bisect, error tracking, feature flags.
- **Include one wrong turn.** It makes the story honest and shows you can discard a theory.
- **End with root cause + fix + prevention.** A regression test, a lint rule, an alert, or a code comment.
- **Keep it 2 to 3 minutes**, with the interesting insight in the middle, not drowned in setup.

## Model structure
1. **Symptom and impact** (who, how often, how bad).
2. **How I reproduced it** (or why I could not, and what I did instead).
3. **Hypotheses**: A (ruled out how), B (ruled out how), C (confirmed how).
4. **Root cause** in one plain sentence.
5. **Fix** and **prevention**.

```mermaid
flowchart TD
  S[Symptom reported] --> R[Reproduce and shrink]
  R --> H[Form hypothesis]
  H --> T[Test with one change or log]
  T -->|wrong| H
  T -->|confirmed| F[Fix root cause]
  F --> P[Add test and monitoring]
```

## Worked example (generic)
**Situation.** "After a release, a small share of users, roughly 2%, reported that the cart showed the wrong item count after they logged in. Support could not reproduce it and it never happened on my machine."

**Task.** "I was the front end owner of the cart, so I had to find the cause quickly because it affected checkout confidence."

**Action.** "First I looked for a pattern in the reports instead of guessing. Every affected user had added items as a guest first, then logged in. That suggested the guest cart and user cart merge. My first hypothesis was that the API merge endpoint was wrong, but the API logs showed correct merged data. So the server was fine and the front end showed stale data. My second hypothesis was caching: our data fetching library cached the cart under a key that did not include the user id, so right after login the old guest entry was served first. That did not explain why only some users were hit. I added logging with timestamps around the login flow and found a race: the cart fetch was triggered by a route change and could finish before the merge request completed. Fast networks lost the race rarely and slow ones often, so it looked random. I reproduced it reliably by throttling the network in devtools and delaying the merge response."

**Result.** "The root cause was two requests with no ordering dependency. I fixed it by awaiting the merge before invalidating and refetching the cart, and by including the user id in the cache key. I added a test that delays the merge response, plus a dashboard alert on a mismatch between the displayed and server item count. The complaints stopped completely. The lesson I took away is to treat 'cannot reproduce' as a hint about timing or state, and to throttle the network early."

## What interviewers look for
| Signal | Strong sign |
|---|---|
| Method | Reproduce, isolate, hypothesise, verify |
| Root cause | Explained, not just patched |
| Data over guesses | Logs, devtools and patterns used |
| Humility | A wrong theory, or asking a colleague |
| Prevention | Test, alert, documentation |
| Communication | Kept stakeholders updated while debugging |

## What to say in the interview
"The hardest bug I handled was an intermittent wrong cart count for about 2% of users. I looked for a pattern first and noticed they were all guests who logged in. I ruled out the API through its logs, then found a race between the cart refetch and the guest cart merge, which I reproduced by throttling the network. I fixed the ordering and the cache key, added a test that delays the merge response, and an alert for mismatched counts."

## Common mistakes
- **Choosing a trivial bug** (a typo) because it was recent.
- **Telling it as luck**: "I randomly changed something and it worked."
- **No root cause**: "We restarted it and it went away."
- **Blaming others** ("the backend team's bug") instead of describing the evidence.
- **Skipping prevention.**
- **Too much technical background**, so the interviewer loses the thread.
- **Pretending it was straightforward.** Hardest means there was a dead end.

## Common follow-up questions
- How did you reproduce it, and how long did it take to find the cause?
- What other hypotheses did you consider and discard?
- What tools did you use, and would you use a different one now?
- How did you verify the fix worked in production?
- What did you add so it cannot happen again?
- When did you decide to ask for help?
