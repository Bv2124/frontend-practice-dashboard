# Optimistic update with rollback

**An optimistic update changes the UI immediately, assuming the server call will succeed, and undoes the change if it fails.** The app feels instant because the user never waits for the network.

## Analogy
Tapping your card at a shop. The cashier hands you the bag straight away and trusts the payment will go through. If the bank declines it a few seconds later, they call you back and take the bag back.

## Key points
- Order of work: **remember previous value, update UI, send request, on error restore**.
- Roll back **one item** with a functional update (`setItems(prev => ...)`). A whole list snapshot can erase other changes that happened meanwhile.
- Always tell the user it failed (`role="alert"`), otherwise the star flips back for no visible reason.
- `finally` clears the "saving" flag for both success and failure.
- Overlapping requests for the same item can finish out of order. Disable the control, queue the requests, or use "last write wins" with a request counter.
- Good candidates: likes, toggles, reorder, renaming. Bad candidates: payments or anything that cannot be undone safely.
- With a library: React Query `onMutate` (apply and keep a snapshot), `onError` (roll back from the snapshot), `onSettled` (refetch to be sure). React 19 has `useOptimistic`.

## What to say in the interview
"On click I save the previous value, update state straight away with a functional update, and call the API. If it rejects I restore only that item to the previous value and show an error. The button is disabled while the item is saving so two requests for the same item cannot overlap, and `finally` always unlocks it. With React Query I would do the same with onMutate, onError and onSettled."

## Common mistakes
- Awaiting the server before updating state (that is the pessimistic version).
- Rolling back with a stale `items` variable from the closure instead of a functional update.
- No error feedback, so the rollback looks like a bug.
- Forgetting the cleanup in `finally`, so a failed item stays "saving" forever.
- Mutating the item object in place (`item.favourite = next`), which React cannot detect.

## Common follow-up questions
- When would you refetch after the mutation to be sure the UI matches the server?
- How would you show a "retry" button instead of silently rolling back?
- What changes if the server returns the final value (for example a counter)?
- How do you test the rollback path?
