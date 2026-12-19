# Context + useReducer app

**`useReducer` holds complex state in one pure function, and Context delivers it to any depth without prop drilling.** Together they are the built in "mini Redux" of React.

## Analogy
The reducer is a **bank teller**. You never edit your balance yourself. You hand over a slip (an action: "deposit 50") and the teller applies the rules and writes a new statement. Context is the **notice board** in the lobby where everybody can read the statement.

## Key points
- A reducer is `(state, action) => newState`. It must be **pure**: no mutation, no API calls, no `Date.now()`, no `Math.random()`.
- `dispatch` has a **stable identity**. State does not. Putting both in one context re-renders every consumer on every change, even buttons that only dispatch.
- **Split contexts**: `CartStateContext` for data, `CartDispatchContext` for actions. Dispatch-only components skip re-renders.
- Wrap the context in custom hooks (`useCart`, `useCartDispatch`) so consumers never touch the context object and you can throw when the provider is missing.
- Keep derived values (total, count) out of state. Compute them with selector functions. Two sources of truth drift apart.
- Reducers are trivially unit testable because they are plain functions.
- Unknown action types should `throw`. Returning `state` silently hides typos.

## What to say in the interview
"I model the cart as a reducer with explicit actions, which keeps every transition in one pure, testable function. I provide the state and the dispatch through two separate contexts, so components that only dispatch, like the product list, do not re-render when the cart changes. Consumers use custom hooks that fail loudly outside the provider. Totals are derived with selectors, not stored. If the state grew large or I needed middleware and devtools I would move to Redux Toolkit or Zustand."

## Common mistakes
- Mutating state (`state.items.push(...)`) and returning the same reference. React sees no change and does not re-render.
- One big context with `{ state, dispatch }` created inline: a new object every render re-renders all consumers.
- Storing `total` in state and forgetting to update it in one of the cases.
- Async work or side effects inside the reducer. Do them in an event handler or effect, then dispatch the result.
- Not wrapping an inline context value in `useMemo` when you do pass an object.

## Common follow-up questions
- Why split state and dispatch? What exactly re-renders?
- Context vs Redux vs Zustand: when does Context stop being enough?
- How do you persist the reducer state to localStorage?
- How would you type the actions in TypeScript (discriminated union)?
