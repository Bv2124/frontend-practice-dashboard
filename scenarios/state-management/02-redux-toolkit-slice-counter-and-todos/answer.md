# Redux Toolkit slice

**Redux Toolkit (RTK) is the official, batteries included way to write Redux.** `createSlice` bundles the reducer and the action creators, and Immer lets you write "mutating" code that is really immutable.

## Analogy
A slice is a **department in a company**. The store is the head office with one rule: nobody edits another department's records. You send a written request (an action) to the department, and only its own clerk (the reducer) updates the files.

## Key points
- `createSlice({ name, initialState, reducers })` returns `{ reducer, actions }`. Action types are generated as `"name/reducerName"`.
- **Immer** inside slice reducers: `state.items.push(x)` is safe. Immer records your changes on a draft and produces a new immutable state.
- Either **mutate** the draft OR **return** a new value. Never both in the same reducer.
- Keep reducers **pure**. Anything random or time based (ids, dates) goes in a **prepare callback**.
- `configureStore` sets up Redux DevTools, the thunk middleware and dev checks (serialisable and immutable state checks) for you.
- Read with `useSelector(selector)`, write with `dispatch(action)`. `useSelector` re-renders only when the selected value changes (compared with `===`).
- **Selectors** (`selectVisibleTodos`) keep derived data out of the store. `createSelector` memoises them so the same input returns the same array reference.
- Do not store derived data, functions, class instances or Dates in the store. Keep it serialisable.

## What to say in the interview
"I split the state into slices by feature. Each slice owns its reducers, and I write them with createSlice so I get action creators for free. Immer makes the update logic readable, but the result is still immutable. Ids are generated in a prepare callback so the reducer stays pure. Components read through selectors, and derived values like the filtered list use createSelector so they are memoised. For server data I would use RTK Query instead of hand written thunks."

## Common mistakes
- Returning a new value AND mutating the draft in the same reducer.
- Calling `nanoid()` or `Date.now()` inside the reducer, which makes it impure.
- `useSelector(state => state.todos.items.filter(...))`: it returns a new array every time, so the component re-renders on every store change. Use `createSelector` or select the primitives and filter in the component.
- Putting every piece of UI state (like a modal flag) in Redux. Local state is fine for local things.
- Mutating state outside a slice reducer, for example in a component.

## Common follow-up questions
- What is Immer and what are the limits of the draft?
- createAsyncThunk vs RTK Query?
- How do two slices react to the same action (`extraReducers`, builder callback)?
- Redux vs Zustand vs Context: how do you choose?
