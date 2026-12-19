# Request dedupe and simple cache

Several components often ask for the same data at the same moment (a header, a sidebar and a page all need `/user/1`). Without care you fire three identical requests.

Write `createCachedFetcher(fetcher, options)` that wraps any async function `fetcher(key)` and adds:

1. **Dedupe**: if a request for `key` is already in flight, return the **same promise** instead of calling `fetcher` again.
2. **Cache**: after a success, serve the value from memory for `ttl` milliseconds without calling `fetcher`.
3. **No error caching**: a failed request is not cached and not left in flight, so the next call tries again.
4. **`invalidate(key)`** removes one cached entry (and `clear()` removes all).

## Signature
`createCachedFetcher(fetcher, { ttl = 1000, now = Date.now })` returns `{ get(key), invalidate(key), clear(), stats() }`.

- `get(key)` returns a Promise of the value.
- `stats()` returns `{ calls }`: how many times the real `fetcher` ran.
- `now` is injectable so a test can move time forward without waiting.

## Examples (`ttl: 1000`)

| Action | `fetcher` calls |
|---|---|
| `get("a")` three times at once | `1` (deduped) |
| `get("a")` again, 500 ms later | still `1` (cache hit) |
| `get("a")` again, 1500 ms later | `2` (expired) |
| `get("a")` fails, then `get("a")` | `2` (errors are retried) |
| `invalidate("a")`, then `get("a")` | one more call |
| `get("a")` and `get("b")` together | `2` (different keys) |

The file has a demo block that prints labelled results. Make the checks in the solution pass.
