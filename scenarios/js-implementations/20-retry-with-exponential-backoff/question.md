# retry with exponential backoff

Implement `retry(fn, options)` that calls an async function until it succeeds or the retries are used up. Between attempts it waits **longer each time** (exponential backoff).

## Signature
`retry(fn, { retries = 3, baseDelay = 100, maxDelay = 1000, sleep })` returns a Promise.

- `fn(attempt)` returns a promise. `attempt` starts at `0`.
- `retries` = number of EXTRA tries after the first one, so `retries: 3` allows at most 4 calls.
- The wait before retry number `n` (n = 0, 1, 2...) is `min(baseDelay * 2 ** n, maxDelay)`.
- If every attempt fails, reject with the **last** error.
- `sleep(ms)` is injectable (default: a real timer) so the delays can be recorded in tests.

## Examples (`baseDelay: 100`, `retries: 3`)

| `fn` behaviour | Result | Delays |
|---|---|---|
| succeeds at once | resolves with the value | none |
| fails twice, then succeeds | resolves with the value | `100, 200` |
| always fails | rejects with the last error after 4 calls | `100, 200, 400` |
| `retries: 0` and fails | rejects after 1 call | none |
