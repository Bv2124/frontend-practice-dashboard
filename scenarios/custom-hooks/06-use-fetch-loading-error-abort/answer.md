# useFetch (loading, error, abort)

**`useFetch` wraps the three states of an async request (loading, success, error) and cancels the request when it is no longer relevant.** It is the standard exercise for `useEffect` cleanup, async code and race conditions.

## Analogy
Ordering at a **restaurant**. You wait (`loading`), then either the dish arrives (`data`) or the kitchen says it is out of stock (`error`). If you change your order or leave, you **cancel** the old one (`AbortController`) so a dish nobody wants never lands on your table.

## Key points
- Effect with `[url, reloadCount]`. Each run owns its own `AbortController`.
- The cleanup calls `controller.abort()`: it runs when `url` changes and on unmount.
- An aborted `fetch` rejects with an error named **`AbortError`**. Ignore it in `.catch`; it is not a failure.
- This also fixes the **race condition**: slow request A (old url) cannot overwrite the result of fast request B (new url), because A was aborted.
- Reset to `{ data: null, error: null, loading: true }` when a new request starts.
- With real `fetch` also check `response.ok`: HTTP 404 and 500 do **not** reject by themselves.
- `refetch` is a counter in the dependency list wrapped in `useCallback`.
- StrictMode runs effects twice in development: mount, cleanup (abort), mount again. This proves your cleanup works.

## What to say in the interview
"One state object holds data, loading and error. An effect keyed on the url starts the request with an `AbortController` and returns a cleanup that aborts it. In the catch I ignore `AbortError`, so cancelled requests do not show as errors and an outdated response can never overwrite a newer one. `refetch` bumps a counter that the effect depends on. In a real project with caching and deduplication I would use React Query."

## Common mistakes
- No cleanup, so a slow old response overwrites the new one (race condition) or sets state after unmount.
- Showing `AbortError` as an error message.
- Forgetting `response.ok` with real `fetch`.
- Leaving `loading` as `false` for the first render, so the UI flashes "no data".
- An `async` function directly as the effect callback (effects must return a cleanup function, not a promise).
- Putting an object in the dependency array that changes every render, creating an infinite fetch loop.

## Common follow-up questions
- Ignore flag versus AbortController? (A flag ignores the result; abort also stops the network work.)
- How would you add caching or deduplication? (A module level `Map`, or React Query/SWR.)
- How would you add retry with backoff?
- How would you support POST requests and request bodies?
