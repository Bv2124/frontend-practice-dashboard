# Request dedupe and simple cache

**Request dedupe means identical requests that overlap in time share one network call, and a cache means a finished answer is reused for a while.** Together they cut duplicate traffic and make UIs feel instant.

## Analogy
A coffee shop gets three orders for the same latte at once. The barista makes **one** big latte and pours it into three cups (dedupe). For the next minute, a pitcher of it stays on the counter, so new customers are served at once (cache). If the machine breaks, nobody keeps the "broken" pitcher: the next order tries again.

## Key points
- Two stores with two jobs: `inflight` (key -> **Promise**) while running, `cache` (key -> **value + expiry**) after success.
- Dedupe works because every caller receives the **same promise object**. The fetcher runs once.
- Always delete the key from `inflight` when the request settles (`finally`), success or failure.
- **Never cache errors.** One timeout must not poison the key for a whole TTL.
- A TTL is a trade off: longer is faster and cheaper but can show stale data.
- Inject the clock (`now`) so TTL logic is testable without sleeping.
- Build the key from everything that changes the answer: URL, params, user id.

```js
function get(key) {
  const hit = cache.get(key);
  if (hit && now() < hit.expiresAt) return Promise.resolve(hit.value); // cache
  if (inflight.has(key)) return inflight.get(key);                      // dedupe
  const p = fetcher(key)
    .then((v) => (cache.set(key, { value: v, expiresAt: now() + ttl }), v))
    .finally(() => inflight.delete(key));
  inflight.set(key, p);
  return p;
}
```

## What to say in the interview
"I keep an in-flight map of promises and a cache map of values with an expiry. A call first checks the fresh cache, then the in-flight map, and only then starts a request. I store the promise before anything awaits, so concurrent callers share it. I only cache successes, I always clear the in-flight entry in a finally, and I inject the clock so I can test expiry. In production I would use React Query or SWR, which add stale-while-revalidate, retries and eviction."

## Common mistakes
- Caching only the **result**, so parallel callers all miss and fire duplicate requests.
- Caching a rejected promise, so errors stick.
- Forgetting to remove the in-flight entry on failure, so the key hangs forever.
- A key that ignores parameters (`/items?page=1` and `?page=2` share an entry).
- An unbounded cache that grows for ever (add a max size or LRU).

## Common follow-up questions
- How would you implement stale-while-revalidate?
- How would you limit memory with a max size and LRU eviction?
- What if one deduped caller aborts? (Reference counting the callers before aborting the shared request.)
- How do React Query and SWR dedupe requests?
