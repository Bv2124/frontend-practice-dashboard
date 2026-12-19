# Rate limiting in a handler

Protect `GET /api/limited` with a **fixed window rate limiter** kept in memory.

## Rules
- Each client may make **3 requests per 10 second window**.
- The client is identified by the `x-client-id` header (fallback: first IP in `x-forwarded-for`, then `"unknown"`).
- The current time comes from the `x-test-now` header (milliseconds) when present, otherwise `Date.now()`. This keeps the exercise deterministic.
- Allowed request: **200** `{ "ok": true, "remaining": n }` plus headers `X-RateLimit-Limit` and `X-RateLimit-Remaining`.
- Over the limit: **429** `{ "error": "Too many requests", "retryAfter": seconds }` plus a `Retry-After` header (whole seconds until the window ends).
- A non numeric `x-test-now` → **400** `{ "error": "Invalid x-test-now" }`.
- Every client has its own counter. A new window resets the counter.

## Files
| File | Purpose |
|---|---|
| `rateLimit.ts` | `checkRateLimit(key, now)` and the store |
| `limited/route.ts` | the `GET` handler |

## Expected shape of the run
| Request | Client | now (ms) | Expect |
|---|---|---|---|
| 1 to 3 | alice | 1000 to 3000 | 200, remaining 2, 1, 0 |
| 4 | alice | 4000 | 429, Retry-After 6 |
| 5 | bob | 4000 | 200 |
| 6 | alice | 10000 | 200 (new window) |
| 7 | alice | `abc` | 400 |
