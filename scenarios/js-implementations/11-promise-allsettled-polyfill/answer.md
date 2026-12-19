# Promise.allSettled polyfill

**`Promise.allSettled` waits for every promise to finish and reports each outcome.** It never fails because of one failing input.

## Analogy
A **teacher collecting homework**: she waits until every student has either handed in work or said "I did not do it", and then writes one line per student. One missing homework does not stop her from marking the others.

## Key points
- Same skeleton as `Promise.all`: results array, `remaining` counter, `Promise.resolve(item)`, store by index.
- Both callbacks store a result object. Neither one calls `reject`.
- Success shape: `{ status: "fulfilled", value }`. Failure shape: `{ status: "rejected", reason }`.
- A helper `settle(index, result)` keeps the counter logic in one place.
- Use it when results are independent: dashboards, batch uploads, health checks.
- `all` fails fast. `allSettled` waits for everyone. `race` returns the first settled. `any` returns the first fulfilled.
- A non iterable still rejects with a `TypeError`.

## What to say in the interview
"It is `Promise.all` where a rejection is not special: I attach a handler to both outcomes, store a `{status, value}` or `{status, reason}` object at the index, and resolve when the counter reaches zero. The returned promise never rejects for a failed input, so I can inspect the failures afterwards."

## Common mistakes
- Calling `reject` in the failure branch (that turns it into `Promise.all`).
- Using `.catch` after `.then` on the same chain in a way that stores the error as `fulfilled`.
- Storing the raw value instead of the `{ status }` object.
- Forgetting the empty input case.
- Wrong order (push instead of index).

## Common follow-up questions
- `all` vs `allSettled` vs `any`?
- How to split successes and failures afterwards?
- Which one would you use to load independent dashboard widgets?
