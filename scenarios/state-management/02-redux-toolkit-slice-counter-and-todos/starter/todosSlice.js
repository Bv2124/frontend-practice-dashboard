import { createSlice, createSelector, nanoid } from "@reduxjs/toolkit";

const initialState = {
  items: [
    { id: "t1", text: "Read the Redux Toolkit docs", done: true },
    { id: "t2", text: "Write a slice", done: false },
  ],
  filter: "all", // "all" | "active" | "done"
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    // TODO: addTodo with a prepare callback (generate the id with nanoid()).
    //   addTodo: { reducer(state, action) { ... }, prepare(text) { ... } }
    // TODO: toggleTodo(id), removeTodo(id), setFilter(filter).
  },
});

export const { addTodo, toggleTodo, removeTodo, setFilter } = todosSlice.actions;

const selectItems = (state) => state.todos.items;
export const selectFilter = (state) => state.todos.filter;

// TODO: use createSelector so the filtered array is only rebuilt when items or filter change.
export const selectVisibleTodos = createSelector([selectItems, selectFilter], (items) => items);

// TODO: count the todos that are not done.
export const selectRemainingCount = (state) => 0;

export default todosSlice.reducer;
