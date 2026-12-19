# Fetch wrapper with interceptors

**A fetch wrapper is one function that every API call goes through, so cross cutting work (auth header, logging, errors) is written once.** Interceptors are small hooks that run before the request is sent and after the response arrives.

## Analogy
A reception desk in an office. Every visitor (request) passes the desk, which checks the badge and adds a pass (headers) on the way in, and logs the visit and sorts the post (response handling) on the way out. Nobody has to repeat those steps at every door.

## Key points
- The whole thing is a **promise chain**: `request interceptors -> dispatch -> response interceptors`. Each interceptor is one `.then(fulfilled, rejected)`.
- `fetch` **does not reject on 404 / 500**. The wrapper checks `res.ok` and throws one consistent `HttpError`.
- One error shape (`status`, `data`, `url`) means every caller writes one `catch`. `status 0` is the convention for "no response".
- An error handler that **returns** a value recovers the chain. One that **throws** keeps it failing.
- `use` returns an id and `eject(id)` removes it. Use a `null` slot so other ids do not shift.
- Inject `fetchImpl` so tests use a fake and no real network is needed.
- Typical interceptors: attach token, log timing, unwrap `{ data }` envelopes, redirect on 401, refresh token and replay.

## What to say in the interview
"I keep an array of interceptors per phase and build a promise chain: request interceptors, one dispatch function that calls fetch and parses the body, then response interceptors. Dispatch throws an `HttpError` for non 2xx because fetch itself only rejects on network failure. Error handlers can recover by returning a value. I inject the fetch implementation so it is easy to test, and I would add timeouts with AbortController and a token refresh interceptor on top."

## Common mistakes
- Treating `await fetch()` success as HTTP success and never checking `res.ok`.
- Calling `res.json()` on an empty 204 body (throws).
- Forgetting `Content-Type: application/json` when sending a JSON body.
- Mutating the shared `config` object so one request leaks headers into the next.
- Swallowing errors in an interceptor (`catch` without rethrow) so callers see `undefined`.
- Reading the body twice (a Response body can be consumed once).

## Common follow-up questions
- How would you add a timeout to every request?
- How do you refresh an expired token without firing five refresh calls at once?
- How would you type this wrapper in TypeScript (generics for the response)?
- When would you choose axios, ky or React Query instead of your own wrapper?
