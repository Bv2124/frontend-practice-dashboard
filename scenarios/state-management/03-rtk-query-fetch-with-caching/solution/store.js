import { configureStore } from "@reduxjs/toolkit";
import { api } from "./apiSlice";

// STEP 5: the store needs BOTH pieces from the API slice: its reducer (the cache lives in
// the state tree) and its middleware (timers, invalidation, refetching).
// COMMON MISTAKE: forgetting the middleware. Queries still run, but cache expiry and tag
// invalidation do not, and the console warns about it.
export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(api.middleware),
});
