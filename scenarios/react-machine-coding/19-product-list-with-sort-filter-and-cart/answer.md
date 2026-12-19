# Product list with sort, filter and cart

**The visible list is derived state: `PRODUCTS` run through a filter, filter, sort pipeline on every render.** Only the controls (query, category, sort) and the cart are real state.

## Analogy
Think of a **shop shelf with a lens in front of it**. The products never move. The search box, category and sort just change the lens you look through. The shopping basket is separate: changing the lens does not empty it.

## Key points
- State: `query`, `category`, `sort`, `cart`. Everything else is computed.
- Pipeline order: category filter, text filter, then sort. Filtering first sorts fewer items.
- `sort` mutates the array. Always sort a copy (`[...list].sort(cmp)`); the result of `filter` is already a new array.
- Comparators live in an object keyed by the select value, so adding a sort option is one line. `Featured` means "do not sort".
- Strings: use `localeCompare` for names, subtraction for numbers.
- `useMemo` is an optimisation, not a requirement here. With 10 items plain derivation is fine; with thousands it avoids re-sorting on every unrelated render.
- Cart as `{ [id]: qty }` keeps adds O(1) and avoids duplicate lines; derive lines and total from it.
- Labels for every control, `button type="button"`, and `key={product.id}`.
- Money as integer cents.

## What to say in the interview
"I only keep the controls and the cart in state; the visible products are derived by filtering by category and text and then sorting a copy. I never sort the source array because sort mutates. The cart is an id to quantity map so adding is trivial and there are no duplicate lines. With big lists I would memoise the pipeline, debounce search, and move the filtering to the server."

## Common mistakes
- Storing the filtered list in state and trying to keep it in sync (stale results).
- `PRODUCTS.sort(...)` directly, which reorders the source and the `Featured` order is lost forever.
- Case-sensitive search.
- Index as key on a list that gets filtered and sorted (wrong rows keep state).
- Resetting the cart when filters change because it lived in the same state object.

## Common follow-up questions
- How do you sync filters with the URL?
- How would you paginate or virtualise a very long list?
- Server-side vs client-side filtering: when do you switch?
