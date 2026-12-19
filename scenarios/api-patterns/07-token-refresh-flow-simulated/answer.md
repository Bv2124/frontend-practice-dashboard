# Token refresh flow

**A token refresh flow catches the 401 of an expired access token, gets a new token with the refresh token, and replays the failed request.** The user stays signed in and never sees the interruption.

## Analogy
Your hotel key card stops working at the door. You walk to reception once, get a new card, and go back. If five guests from your group are stuck at the door, one person goes to reception and brings back cards for everyone, instead of five people queueing for the same desk.

## Key points
- **Access token**: short life (minutes), sent on every call. **Refresh token**: long life, sent only to the refresh endpoint.
- Detect expiry by a `401` (reactive) or by reading the expiry time (proactive).
- **Single flight**: store the in-progress refresh promise and share it. This is the part interviewers wait for.
- **Rotation**: the server issues a new refresh token each time and invalidates the old one. Two parallel refreshes would use the same old token and the second one would fail and log the user out.
- Replay the original request **once**. A second 401 means the new token is also bad, so stop.
- When the refresh fails: clear tokens, send the user to the login page, reject the waiting calls.
- Only 401 triggers a refresh. 403 means "signed in but not allowed", refreshing will not help.
- Storage matters: a refresh token in an `HttpOnly` cookie is safer than in `localStorage` (see the JWT vs cookies scenario).

## What to say in the interview
"On a 401 I call a refresh function that is guarded by one shared promise, so ten parallel failures cause one refresh call. The new tokens are stored, including the rotated refresh token, and each waiting request is replayed once. If the refresh fails I clear the session, trigger logout and reject. 404, 403 and 500 never trigger a refresh. In production I would put this in an interceptor, refresh a little before expiry, and keep the refresh token in an HttpOnly cookie."

## Common mistakes
- Every failed request calls refresh itself: a burst of refreshes and a rotated token that is rejected.
- Not resetting the shared promise, so the next expiry never refreshes.
- Forgetting to store the new refresh token (the next refresh uses the dead one).
- Replaying forever when the server keeps answering 401.
- Refreshing on 403 or on every error.
- Not logging the user out when the refresh itself fails.

## Common follow-up questions
- What is the difference between 401 and 403?
- How do you handle tokens across several browser tabs?
- How would you add this to an axios or fetch interceptor?
- What happens to a request that was sent while the refresh was running?
