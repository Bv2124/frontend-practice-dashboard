# Token refresh flow (simulated)

Access tokens are short lived. When one expires the server answers `401`. A good client refreshes the token **silently** and repeats the failed request, so the user never notices.

Everything is simulated in the file: a fake auth server (`createFakeServer`) and a `tokens` object. The fake server **rotates refresh tokens**: every refresh returns a new refresh token and the old one stops working.

## Your task
Implement `createApiClient({ server, tokens, onLogout })` and its `api(path)` function:

1. Send the request with `tokens.accessToken`. A `2xx` answer returns `res.body`.
2. On `401` (and when a refresh token exists) call `server.refresh(tokens.refreshToken)`. On success store **both** new tokens and **replay the request once**.
3. **Single flight:** if several requests get a `401` together, only **one** refresh call may happen. All of them wait for it and then replay.
4. If the refresh fails, clear both tokens, call `onLogout()` once and reject the waiting requests with the `401` error.
5. Replay only once. If the replay is still `401`, reject. No infinite loop.
6. Other errors (404, 500) must **not** trigger a refresh.

## Expected behaviour
| Situation | Result | Refresh calls |
|---|---|---|
| Valid token | data returned | 0 |
| Expired token, one request | data returned (refreshed and replayed) | 1 |
| Expired token, three parallel requests | all three succeed | 1 |
| Refresh token revoked, two requests | both reject with status 401, `onLogout` called once | 1 |
| Server still says 401 after refresh | rejects after 2 requests in total | 1 |
| `404` | rejects with status 404 | 0 |
