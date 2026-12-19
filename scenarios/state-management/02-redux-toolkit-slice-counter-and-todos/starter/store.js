import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import todosReducer from "./todosSlice";

// TODO: make sure both reducers are registered under the keys `counter` and `todos`.
// Hint: configureStore({ reducer: { counter: counterReducer, ... } })
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    todos: todosReducer,
  },
});
