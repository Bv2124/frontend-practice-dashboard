# Retry with backoff

**Retrying with exponential backoff means: when a call fails for a temporary reason, try again after waiting 100 ms, then 200 ms, then 400 ms and so on.** The growing wait gives a struggling server time to recover instead of hammering it.

## Analogy
Calling a busy restaurant to book a table. You do not redial every second. You wait a bit, then a longer bit, and you stop trying when they tell you "we are fully closed" (a 400) rather than "line is busy" (a 503).

## Key points
- **Which errors?** Retry network errors, `429` and `5xx`. Do not retry `4xx` client errors, they will fail the same way.
- **Backoff**: `delay = min(maxDelay, baseDelay * factor ** attempt)`. The cap prevents absurd waits.
- **Jitter**: add randomness (`random() * delay`). Without it, 1000 clients that failed together all retry together (thundering herd).
- **Limit**: always a maximum number of attempts, then surface the **last** error.
- **Idempotency**: only retry requests that are safe to repeat (GET, PUT, DELETE) or protected by an idempotency key (POST).
- **Cancellation**: waiting is part of the operation. Pass an `AbortSignal` so leaving the page stops the loop.
- **Testability**: inject `sleep` and `random` so the checks are instant and deterministic.

## What to say in the interview
"I loop up to `retries` times. I only retry transient failures: network errors, 429 and 5xx. The wait doubles each time with a cap, and I add full jitter so clients do not synchronise. The sleep and random functions are injected for tests, the signal cancels the wait, and after the last attempt I rethrow the last error. For POST I would need an idempotency key."

## Common mistakes
- Retrying every error, including `400` and `401`.
- `return fn()` without `await` inside the `try`: the rejection escapes the `catch`.
- A fixed delay (no backoff) or no cap on the delay.
- Retrying forever, or retrying non idempotent requests, which can create duplicates.
- Off by one: `retries = 3` means 4 calls in total (1 first try + 3 retries).

## Common follow-up questions
- What is a circuit breaker and how is it different from retry?
- How do you respect a `Retry-After` header?
- How would you retry in React Query or axios (`axios-retry`)?
