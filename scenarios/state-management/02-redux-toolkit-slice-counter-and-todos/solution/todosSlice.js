/**
 * WHAT:  Two Redux Toolkit slices (counter and todos), the store, and selectors.
 * WHY:   Redux Toolkit is the standard way to use Redux today. Interviewers check that you
 *        know createSlice, Immer, prepare callbacks, selectors and how components subscribe.
 * HOW:
 *   1. createSlice defines the initial state and the reducers. It returns the reducer
 *      and one action creator per reducer.
 *   2. configureStore (store.js) combines the slice reducers under one key each.
 *   3. <Provider store={store}> makes the store available to the component tree.
 *   4. Components read with useSelector(selector) and write with dispatch(action).
 * EDGE CASES: blank todo text, toggling or removing an unknown id, filter changes while
 *             the list is empty.
 */
import { createSlice, createSelector, nanoid } from "@reduxjs/toolkit";

// STEP 1: the initial state. Analogy: the starting contents of the department's filing cabinet.
const initialState = {
  items: [
    { id: "t1", text: "Read the Redux Toolkit docs", done: true },
    { id: "t2", text: "Write a slice", done: false },
  ],
  filter: "all", // "all" | "active" | "done"
};

// STEP 2: the slice. The `reducers` object holds one function per action.
const todosSlice = createSlice({
  name: "todos", // becomes the prefix of the action types: "todos/addTodo", ...
  initialState,
  reducers: {
    addTodo: {
      // INTERVIEW TIP: reducers must be pure. nanoid() is random, so it runs in `prepare`,
      // BEFORE the action is dispatched. The reducer then only receives plain data.
      prepare(text) {
        return { payload: { id: nanoid(), text: String(text).trim(), done: false } };
      },
      reducer(state, action) {
        // Edge case: ignore empty text.
        if (!action.payload.text) return;
        // STEP 3: "mutating" code is fine here. Immer turns it into an immutable update.
        // COMMON MISTAKE: outside createSlice this would mutate real state. Only a draft is safe.
        state.items.push(action.payload);
      },
    },
    toggleTodo(state, action) {
      const todo = state.items.find((t) => t.id === action.payload);
      if (todo) todo.done = !todo.done;
    },
    removeTodo(state, action) {
      // COMMON MISTAKE: do not mutate AND return in one reducer. Return the new array only.
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    setFilter(state, action) {
      state.filter = action.payload;
    },
  },
});

// Action creators are generated for us: addTodo("x") gives { type: "todos/addTodo", payload: {...} }.
export const { addTodo, toggleTodo, removeTodo, setFilter } = todosSlice.actions;

// STEP 4: selectors. Plain "input selectors" read the state, createSelector derives data.
const selectItems = (state) => state.todos.items;
export const selectFilter = (state) => state.todos.filter;

// INTERVIEW TIP: createSelector memoises. With the same items and filter it returns the SAME
// array reference, so useSelector does not trigger a needless re-render.
// COMMON MISTAKE: useSelector(s => s.todos.items.filter(...)) returns a new array every time.
export const selectVisibleTodos = createSelector([selectItems, selectFilter], (items, filter) => {
  if (filter === "active") return items.filter((t) => !t.done);
  if (filter === "done") return items.filter((t) => t.done);
  return items;
});

// Derived value, never stored in state.
export const selectRemainingCount = (state) => state.todos.items.filter((t) => !t.done).length;

export default todosSlice.reducer;
