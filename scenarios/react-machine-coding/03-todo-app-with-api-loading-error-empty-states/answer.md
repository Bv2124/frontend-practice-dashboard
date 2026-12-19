# Todo app with API (loading, error, empty states)

**Every async request has at least four UI states: loading, error, empty and success.** Interviewers want to see you handle all of them, not only the happy path.

## Analogy
Ordering at a restaurant: the waiter can say "coming up" (loading), "we are out of that" (error), "the table has nothing ordered yet" (empty), or bring the food (success). A good app tells the customer which one it is.

## Key points
- Model the request with a **status** (`"loading" | "error" | "success"`) plus `data` and `error`. This avoids impossible combinations like `loading && error`.
- Fetch in `useEffect`. The **cleanup** sets `ignore = true`, so a late response of an old effect run is dropped. This also makes StrictMode (which mounts, unmounts and mounts again in development) safe: you may see two requests, but only the last one is used.
- **Retry** = a `reloadKey` in the dependency array. Bumping it re-runs the effect, with no duplicated fetch code.
- **Mutations** (add, delete) are separate from the initial load: they have their own pending flag and their own error, so one failed delete does not blank the list.
- Wait for the server's response before updating the list (pessimistic update). Use the returned todo, because the server owns the `id`.
- Disable submit buttons while pending to prevent double submits.

## What to say in the interview
"I model the request as a status: loading, error, success, and the empty list is a special case of success. I fetch in an effect with a cleanup flag so stale or unmounted responses are ignored, and a reload key gives me retry. Adding and deleting have their own pending and error handling, and I only update the list after the server confirms. If this grew, I would move to React Query for caching and retries."

## Common mistakes
- Only handling success: no loading indicator, no error UI, a blank screen on empty.
- `async` function passed directly to `useEffect` (it returns a Promise, not a cleanup function). Define an inner function or use `.then`.
- Missing cleanup: setting state after unmount, or an old slow response overwriting a newer one.
- Forgetting `.catch`, so a rejected promise is unhandled and the spinner never stops.
- Clearing the input before the request succeeds, so the user loses their text on failure.

## Common follow-up questions
- Optimistic updates and rollback?
- AbortController versus an ignore flag?
- When would you reach for React Query or SWR?
- How do you test loading and error states?
