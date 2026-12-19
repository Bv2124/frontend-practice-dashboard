# Rate limiting in a handler

**Rate limiting caps how many requests one client may make in a time window; extra requests get `429 Too Many Requests`.** It protects against abuse, brute force logins and runaway clients.

## Analogy
A **turnstile at a metro station** that lets three people through every ten seconds per ticket. When the count is used up, you wait for the next round, and a sign tells you how many seconds are left (`Retry-After`).

## Key points
- **Identify the client**: API key or user id is best. IP address is a fallback (use the first value of `x-forwarded-for` only if your proxy sets it).
- **Fixed window**: simple, O(1). Weakness: a burst at the end of one window and the start of the next can double the allowed rate.
- **Sliding window** (log or counter): smoother, more memory or maths.
- **Token bucket**: tokens refill at a steady rate, allows short bursts, very common. Leaky bucket smooths the output rate.
- Respond with **429**, `Retry-After` (seconds), and informative headers (`X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`; the standard draft names are `RateLimit-*`).
- **In memory state only works for one long running process.** On serverless, edge or several instances use Redis (for example Upstash) or a gateway/CDN rule.
- Inject the clock (here a header) so tests do not need real sleeping.
- Sweep or expire old entries so the Map does not leak memory.
- Apply stricter limits on sensitive routes (login, password reset, OTP).

## Example (token bucket sketch)

```ts
// Refill continuously: tokens = min(capacity, tokens + elapsedSeconds * refillPerSecond)
function take(bucket: { tokens: number; last: number }, now: number): boolean {
  const capacity = 5;
  const refillPerSecond = 1;
  bucket.tokens = Math.min(capacity, bucket.tokens + ((now - bucket.last) / 1000) * refillPerSecond);
  bucket.last = now;
  if (bucket.tokens < 1) return false; // blocked
  bucket.tokens -= 1;
  return true; // allowed
}
```

## Algorithm comparison

| Algorithm | Burst friendly | Accuracy | Memory per client |
|---|---|---|---|
| Fixed window | edge bursts up to 2x | low | 1 counter |
| Sliding window log | no | exact | one timestamp per request |
| Sliding window counter | mostly | good | 2 counters |
| Token bucket | yes, up to capacity | good | 2 numbers |

## What to say in the interview
"I identify the client from an API key or user id, keep a counter per client and window, and return 429 with `Retry-After` when the limit is reached. For the exercise the counters live in a Map and the clock is injectable. In production I would use a shared store such as Redis, because with serverless or several instances an in-memory Map gives each instance its own budget. I would also consider a token bucket to allow small bursts."

## Common mistakes
- Returning `403` or `500` instead of `429`.
- No `Retry-After`, so clients hammer the API.
- Trusting `x-forwarded-for` from the public internet.
- In-memory limiter on serverless and believing it is global.
- Never cleaning the Map.
- Counting only successful requests (failed logins must count too).

## Common follow-up questions
- Where would you rate limit: middleware, handler or API gateway?
- How do you rate limit by user and by IP together?
- How would you implement it atomically in Redis? (`INCR` plus `EXPIRE`, or a Lua script)
- How do you handle legitimate bursts such as page load fetching many APIs?
