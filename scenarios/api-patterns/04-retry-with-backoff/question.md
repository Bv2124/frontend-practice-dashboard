# Retry with backoff

Network calls fail for short, temporary reasons. Write `retryRequest(fn, options)` that calls an async function and **retries only when it makes sense**, waiting longer after every failure.

A tiny **fake flaky API** (`createFlakyApi`) is in the file: it fails a chosen number of times with a chosen HTTP status and then succeeds. Everything runs offline.

## Requirements
1. Call `fn(attempt)` (attempt starts at `0`). Success returns the value at once.
2. After a failure wait `min(maxDelay, baseDelay * factor ** attempt)` ms, then try again. Defaults: `retries = 3`, `baseDelay = 100`, `factor = 2`, `maxDelay = 2000`.
3. Retry only if `shouldRetry(error)` is true. The default retries network errors (no `status`), `429` and `5xx`. A `400` or `404` is thrown immediately.
4. `jitter: true` waits `random() * delay` instead (called "full jitter").
5. `onRetry({ attempt, delay, error })` is called before every wait (use it for logging).
6. After the last attempt throw the **last** error.
7. `signal` (AbortSignal): aborting during a wait stops the retrying and rejects with an `AbortError`.
8. `sleep` and `random` are injectable so tests do not need real time.

## Expected behaviour
| Fake API | Result | Waits (ms) |
|---|---|---|
| fails 2x with 503, then ok | resolves, 3 calls | 100, 200 |
| fails with 400 | rejects at once, 1 call | none |
| always fails (503), retries 3 | rejects with last error, 4 calls | 100, 200, 400 |
| jitter with `random = () => 0.5` | | 50, 100, 200 |
