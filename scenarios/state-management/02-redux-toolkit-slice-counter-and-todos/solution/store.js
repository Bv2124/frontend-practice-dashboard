import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import todosReducer from "./todosSlice";

// STEP 6: the store. Each key becomes a branch of the state tree:
// { counter: { value }, todos: { items, filter } }.
// INTERVIEW TIP: configureStore also turns on Redux DevTools, thunk middleware and
// development checks that warn about mutation and non serialisable values.
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    todos: todosReducer,
  },
});
