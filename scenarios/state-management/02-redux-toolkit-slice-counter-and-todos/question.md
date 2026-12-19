# Redux Toolkit slice (counter and todos)

Build a tiny Redux Toolkit store with **two slices**: a counter and a todo list. The components are written. You write the slices, the selectors and the store.

## Files
| File | Your job |
|---|---|
| `todosSlice.js` | Slice with `addTodo`, `toggleTodo`, `removeTodo`, `setFilter`, plus selectors |
| `counterSlice.js` | Slice with `increment`, `decrement`, `incrementByAmount`, `reset` |
| `store.js` | `configureStore` with both reducers |
| `App.js` | Finished UI: wraps everything in `<Provider store={store}>` and uses `useSelector` / `useDispatch` |

## Requirements
1. **Counter slice**, state `{ value: 0 }`:
   - `increment` adds 1, `decrement` subtracts 1, `incrementByAmount(n)` adds `n`, `reset` sets `0`.
2. **Todos slice**, state `{ items: [{ id, text, done }], filter: "all" }`:
   - `addTodo(text)`: appends `{ id, text, done: false }`. Generate the id with `nanoid` inside a **prepare callback**. Ignore blank text.
   - `toggleTodo(id)`: flips `done`.
   - `removeTodo(id)`: deletes the todo.
   - `setFilter("all" | "active" | "done")`.
3. Selectors:
   - `selectVisibleTodos(state)`: the todos that match the filter. Use `createSelector`.
   - `selectRemainingCount(state)`: number of todos with `done === false`.
4. `store.js` combines the reducers under the keys `counter` and `todos`.

## Expected behaviour
| Action | Result |
|---|---|
| Click **+1** three times | counter = `3` |
| `incrementByAmount(10)` | counter = `13` |
| Add "Buy milk" | list shows it, "2 left" becomes "3 left" |
| Toggle it, filter **Active** | it disappears from the list |
| Filter **Done** | only finished todos |

Open the Redux DevTools if you have them: every action is named like `todos/addTodo`.
