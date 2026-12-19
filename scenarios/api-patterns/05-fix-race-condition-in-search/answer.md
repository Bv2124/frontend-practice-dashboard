# Fix race condition in search

**A race condition in search happens when responses arrive in a different order than the requests were sent, so an old answer overwrites a newer one.** The fix is to make sure only the response of the latest request is allowed to update the state.

## Analogy
You order coffee three times in a row, changing your mind each time ("a", "ap", "app"). The slow barista finishes your first order last and hands it to you, so you drink coffee you no longer want. Cancel the old order (abort) or refuse to take it (ignore flag).

## Key points
- Requests start in order, but **network answers do not come back in order**.
- Effect cleanup runs before the next effect run, so it is the right place to cancel the old request.
- `AbortController` really cancels the request (saves bandwidth). An `ignore` flag only drops the result. Using both is common.
- An aborted `fetch` rejects with `AbortError`. It is expected, not a failure to show to the user.
- **Debouncing is not a fix.** It reduces the number of requests but a slow old answer can still arrive late.
- Other ways: a request id counter in a ref (`if (id !== latestId.current) return`), or a library with built-in cancellation (React Query, SWR).

## What to say in the interview
"The input fires a request per keystroke and the network can answer out of order. In the effect I create an AbortController and pass its signal to the request. The cleanup aborts the previous request, and an `ignore` flag makes sure a late response can never call `setState`. I treat `AbortError` as expected, add a debounce to reduce traffic, and in a real app I would use React Query because it handles this for me."

## Common mistakes
- Thinking "debounce solves it". It lowers the chance but does not remove the race.
- Forgetting the cleanup, so every effect run leaves a live request behind.
- Showing the `AbortError` message to the user.
- Putting the controller in state or outside the effect, so all runs share one controller and abort each other wrongly.
- Not clearing the results when the input becomes empty.

## Common follow-up questions
- What is the difference between debounce and cancel?
- What does `AbortController.abort()` stop on the server side? (usually nothing, only the client stops waiting)
- Why do you see start, abort, start for the same query in StrictMode?
- How would you handle the same race for a button that triggers `POST` requests?
