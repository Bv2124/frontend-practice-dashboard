# retry with exponential backoff

**Retry with backoff re-runs a failing async call, waiting twice as long after every failure.** It protects a struggling server from being hammered and rides out short outages.

## Analogy
Knocking on a door: you knock, wait 1 minute, knock again, wait 2 minutes, then 4. Each time you give the person more time to answer and you avoid annoying them with constant knocking.

## Key points
- Loop with `await` inside `try/catch`. Rethrow when the attempts are exhausted.
- Delay formula: `min(base * 2 ** attempt, max)`. The cap stops waits from growing forever.
- **Jitter** (random 0 to 100 percent of the delay) stops many clients from retrying at the same instant (thundering herd).
- Only retry **transient** errors (network, 429, 5xx). Do not retry 400, 401, 404.
- Inject `sleep` so unit tests run instantly and can assert the delays.
- Always reject with the last error so the caller sees the real reason.

## What to say in the interview
"A loop that awaits `fn`. On failure, if attempts remain I sleep for `base * 2^attempt` capped at a maximum, ideally with jitter, then try again. After the last attempt I rethrow the last error. I would add a `shouldRetry(err)` predicate so we never retry client errors, and inject `sleep` for tests."

## Common mistakes
- Sleeping after the final failure (wasted time before rejecting).
- Off by one confusion between "retries" and "total attempts".
- Retrying non transient errors.
- Using recursion and `setTimeout` callbacks that lose the promise chain.
- No jitter, so all clients retry together.

## Common follow-up questions
- How do you add a `shouldRetry` predicate or an overall timeout?
- How would you cancel pending retries with `AbortController`?
- What is the circuit breaker pattern and how does it relate?
