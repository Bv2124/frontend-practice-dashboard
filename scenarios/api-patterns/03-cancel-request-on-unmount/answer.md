# Cancel request on unmount

**An effect that starts a request must clean up after itself: abort the request when the component unmounts or when its inputs change.** In React this is done with an `AbortController` created in the effect and aborted in the cleanup function.

## Analogy
You order food by phone and then leave the restaurant. A good customer calls back to **cancel** the order, so the kitchen does not cook a meal for nobody.

## Key points
- `const controller = new AbortController()` inside the effect, `signal` goes to `fetch` (or any API that supports it).
- `return () => controller.abort()` is the cleanup. It runs on unmount **and** before the effect re-runs because a dependency changed.
- An aborted `fetch` rejects with a `DOMException` named `AbortError`. Ignore it in `.catch`, report everything else.
- Aborting stops the **client** from waiting and frees the connection. The server may still finish the work, so do not rely on it for side effects.
- If the API has no `signal` support, use an `ignore` flag (`let ignore = false` ... `ignore = true` in cleanup) so the result is dropped. That prevents wrong UI but does not stop the request.
- StrictMode (development) mounts, unmounts and mounts again. The log shows `started`, `aborted`, `started`. That is expected and proves the cleanup works.
- Reset the state at the start of the effect so the UI does not show the previous user's data.

## What to say in the interview
"Every effect that starts async work needs a cleanup. I create an AbortController in the effect, pass its signal to the request, and abort in the cleanup. Aborted requests reject with AbortError, which I ignore, and real errors still update the UI. This avoids wasted requests and stale responses overwriting newer ones. For libraries without signal support I use an ignore flag."

## Common mistakes
- No cleanup at all: the request keeps running and a late response updates state.
- Showing the abort as an error message to the user.
- Creating the `AbortController` outside the effect (one controller reused after it was aborted never works again).
- Thinking `abort()` cancels the work on the server.
- Forgetting to reset `loading` when the id changes, which shows the old profile under the new title.

## Common follow-up questions
- What is the difference between an `ignore` flag and `AbortController`?
- How do you cancel several requests at once? (share one signal, or `AbortSignal.any`)
- How does React Query cancel requests?
