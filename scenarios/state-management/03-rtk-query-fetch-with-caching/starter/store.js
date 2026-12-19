import { configureStore } from "@reduxjs/toolkit";
import { api } from "./apiSlice";

// TODO: also add the RTK Query middleware. Without it caching lifetimes and invalidation do not work.
// Hint: middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(api.middleware)
export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
  },
});
