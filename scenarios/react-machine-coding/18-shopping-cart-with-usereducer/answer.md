# Shopping cart with useReducer

**`useReducer` keeps all state transitions in one pure function `(state, action) => newState`.** Components only describe what happened by dispatching actions.

## Analogy
Think of a **restaurant order slip**. The waiter (component) never changes the kitchen's stock directly. He writes a slip ("add 1 soup") and hands it to the kitchen (reducer), which decides the new state. Every change is on a slip, so it is easy to audit and replay.

## Key points
- Use `useReducer` when state has several related fields or many transitions; `useState` is fine for a single toggle.
- A reducer must be **pure** and **immutable**: no mutation, no API calls, no `Date.now()`, no random.
- Actions are plain objects with a `type` (`{ type: "add", product }`).
- Update one item with `map`, remove with `filter`, append with spread.
- Throw on unknown actions so typos are caught early.
- **Derived state**: item count, subtotal, shipping and total are computed from the cart during render, never stored.
- Money as integer cents, formatted only for display.
- A separate `cartReducer.js` makes the logic unit-testable without React.
- Dispatch identity is stable, so passing it to children does not cause extra renders.

## What to say in the interview
"The cart has several transitions that all depend on the previous cart, so I use useReducer with a pure reducer in its own file. Each action returns a new array using map and filter. Totals are derived while rendering from the cart, so there is a single source of truth. I use integer cents for money. If the cart was needed across the app I would put state and dispatch into context, and I would test the reducer as a plain function."

## Common mistakes
- Mutating the array or an item (`item.qty++`) so React sees no change.
- Storing `total` in state and forgetting to update it in one of the cases.
- Duplicate lines for the same product instead of incrementing.
- Leaving a line with quantity 0 or negative after `decrement`.
- Floating point money (`19.99 * 3`).
- Side effects inside the reducer (StrictMode runs reducers twice to catch exactly this).

## Common follow-up questions
- Reducer vs useState vs Redux Toolkit?
- How do you persist the cart and hydrate it on load?
- How do you add an undo action?
