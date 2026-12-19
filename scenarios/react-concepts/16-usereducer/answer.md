# useReducer

**`useReducer(reducer, initialArg, init)` keeps state in a pure function `(state, action) => newState` and gives you `dispatch` to send it events.** It moves the "what can happen and how does the state change" logic out of the component into one testable place.

## Analogy
A bank teller. You do not reach into the vault and change the balance yourself (`setState`). You hand over a slip saying what happened ("deposit 20"). The teller (the reducer) follows fixed rules and updates the books.

## Key points
- `const [state, dispatch] = useReducer(reducer, initialArg, init?)`. `dispatch(action)` schedules a render with `reducer(currentState, action)`.
- The reducer must be **pure**: same input, same output, no side effects, no mutation. React may call it twice in StrictMode to catch impurity.
- Return the **same state object** when nothing changes (React then skips the render). Use this to ignore invalid transitions, like `submit` while already submitting.
- Prefer `useReducer` when: state has several fields that change together, the next state depends on the previous one in non trivial ways, or the logic has many cases or transitions (forms, wizards, carts, request status).
- Prefer `useState` for one or two independent values.
- Side effects (fetch, timers) stay in event handlers or effects. They `dispatch` events about what happened.
- `dispatch` has a stable identity, so it is safe in dependency arrays and can be passed down without `useCallback`.
- `init` (third argument) runs once for lazy initial state, and is handy to reuse for a "reset" action.
- Model actions as events (`"submit"`, `"success"`), not setters (`"setStatus"`). Impossible states become hard to create.
- Combine with Context (`StateContext` + `DispatchContext`) to share it, which is a mini Redux.
- A reducer is a plain function, so it can be unit tested without rendering anything.

## What to say in the interview
"`useReducer` is `useState` for state with rules. All the transitions live in one pure reducer, the component just dispatches events like submit, success and failure. I use it when several values change together or the next state depends on the previous one, like a form with a status. Side effects stay in the handler; the reducer stays pure, which makes it trivial to unit test and safe under StrictMode. For a simple toggle or a single input I would just use useState."

## Common mistakes
- Mutating state inside the reducer (`state.values.name = ...`; `return state`). React sees the same reference and skips the update.
- Doing a fetch or `Date.now()` / `Math.random()` inside the reducer.
- Forgetting `default` and silently ignoring typos in action types.
- Using action types like `"setLoading"` that let the UI reach impossible states (loading and error at once).
- Calling `dispatch` during render.
- Using `useReducer` for a single boolean.

## Common follow-up questions
- Reducer + Context vs Redux Toolkit?
- Why must reducers be pure (time travel, testing, concurrent rendering)?
- How do you handle async actions (thunk-like patterns, or events as in this demo)?
