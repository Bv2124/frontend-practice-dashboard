# Like button with optimistic update

**An optimistic update shows the expected result immediately, sends the request in the background, and rolls back if the server says no.** It makes slow networks feel instant.

## Analogy
Think of **ordering at a busy cafe**. The cashier says "sure, coming up" and the order appears on your receipt right away (optimistic). Only if the kitchen later says "sorry, we are out of that" does the cashier cross it out and apologise (rollback).

## Key points
- Three steps: (1) save a snapshot of the previous state, (2) apply the change in the UI, (3) call the API and either **reconcile** with the response or **rollback** to the snapshot.
- The snapshot must be taken **before** you change state. Rolling back to "the opposite of now" is wrong after several changes.
- Update immutably with `map` and a small `patch(id, changes)` helper.
- Reconcile on success: trust the server count (other users may have liked meanwhile).
- Rollback on failure plus a visible error, otherwise the UI silently lies.
- Prevent overlapping requests with `pending` + `disabled`. For rapid clicking in a real app you would queue them or let the latest win and ignore stale responses.
- Use `async` / `await` with `try / catch`; a rejected promise must always be handled.
- Accessibility: a real `<button>`, `aria-pressed` for the toggle state, `aria-busy` while pending, `role="alert"` for the failure message.
- Great for: likes, favourites, checkboxes, reordering. Poor for: payments, irreversible actions, anything the user must confirm.
- Libraries do this for you (React 19 `useOptimistic`, TanStack Query `onMutate` / `onError`), but you should know the manual version.

## What to say in the interview
"On click I snapshot the post, immediately apply the toggled state and count, mark it pending and fire the request. On success I reconcile with the server's numbers. On failure I restore the snapshot and show an error. I disable the button while pending so requests do not overlap. In a real app I would use TanStack Query's mutation callbacks or useOptimistic, and I would handle fast repeated clicks by cancelling or queueing."

## Common mistakes
- Waiting for the response before updating (the UI feels laggy, which defeats the pattern).
- No rollback, so a failed request leaves the UI showing a like that never happened.
- Rolling back with `likes - 1` instead of restoring the snapshot (breaks with multiple in-flight updates).
- Unhandled promise rejection (no `catch`).
- Mutating the posts array in place.
- Ignoring double clicks.

## Common follow-up questions
- How do you handle many fast clicks?
- How does `useOptimistic` work?
- When should you avoid optimistic updates?
