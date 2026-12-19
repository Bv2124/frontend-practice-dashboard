# Choosing state management

Your team is starting a mid-sized React product: a **customer dashboard** with a product list, filters, a shopping cart, a multi-step checkout form, user preferences (theme, language) and a notification toast area. About eight developers will work on it for two years. Someone proposes "just put everything in Redux". Someone else says "Context is enough".

## Task
Walk the interviewer through how you would **choose** state management for this app.

1. **Classify the state.** For each piece of data below, say what kind of state it is and where it should live: product list from the API, active filters, current page, cart contents, checkout form values, open or closed modal, logged-in user, theme, toast queue.
2. **Compare the options** (local state, lifting up, Context, `useReducer`, Redux Toolkit, Zustand, Jotai or other atoms, React Query or SWR, URL state, form libraries) with strengths, weaknesses and when you would pick each.
3. **Give a concrete recommendation** for this app and justify it.
4. **Name the failure modes** you want to avoid (stale server data copied into a store, prop drilling, giant context re-rendering the world, over-engineering).
5. Say what you would **decide later** and what would make you change your mind.

## What a strong answer covers
- A decision framework, not a favourite library.
- The server state versus client state distinction.
- Re-render and performance implications.
- Testability, devtools, team size and onboarding cost.
- A migration path if the choice turns out to be wrong.
