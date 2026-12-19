# React 19 use(), useActionState, useOptimistic

**React 19 adds first-class async primitives: `use` reads promises (and context) in render, Actions (functions passed to `<form action>`) handle submissions, `useActionState` tracks their result, and `useOptimistic` shows the expected result instantly.** Together they replace most hand written loading, error and optimistic-update boilerplate.

## Analogy
A restaurant order. `use` is waiting at the table for the dish (Suspense shows "being prepared"). `useActionState` is the order slip that tells you whether the kitchen accepted it. `useOptimistic` is the waiter saying "great choice, coming up" and writing it on your bill immediately, then crossing it out if the kitchen is out of that dish.

## Key points
- **`use(promise)`** suspends the component until the promise resolves, then returns the value. A rejected promise throws to the nearest error boundary.
  - The promise must be **stable across renders**: created in a parent, a cache, a Server Component, or passed as a prop. Creating it in the component body gives a new promise on every render, which suspends forever.
  - Unlike other hooks, `use` can be called **conditionally** and in loops. It also reads context: `use(ThemeContext)`.
- **Suspense**: `use` needs a `<Suspense fallback>` above it. Combine with `startTransition` so existing UI stays while new data loads.
- **Actions**: async functions used in transitions. Pass them to `<form action={fn}>` and React calls `fn(formData)`, tracks pending state, and resets uncontrolled form fields after success.
- **`useActionState(action, initialState)`** returns `[state, formAction, isPending]`. The action gets `(previousState, formData)` and returns the NEXT state. Return errors as state instead of throwing, for expected failures.
- **`useOptimistic(realState, reducer)`** returns `[optimisticState, addOptimistic]`. While an Action is in flight, `optimisticState` is `reducer(realState, input)`. When the action ends, it falls back to `realState` (the truth). That gives automatic **rollback** on failure.
- Call `addOptimistic` **inside an Action or transition** (before the `await`), otherwise React warns.
- The reducer must be **pure**. Give optimistic items a temporary marker (`pending: true`) for styling, and a stable key.
- Form fields reset after a function action finishes. To keep text after an error, return it in state and use it as `defaultValue`.
- These features are designed for Server Actions in Next.js too, but work fully on the client.

```jsx
const [comments, setComments] = useState(initial);
const [optimistic, addOptimistic] = useOptimistic(comments, (cur, text) => [...cur, { text, pending: true }]);
const [state, action, isPending] = useActionState(async (prev, formData) => {
  const text = formData.get("text");
  addOptimistic(text);                         // instant
  try {
    const saved = await save(text);
    setComments((c) => [...c, saved]);          // the truth now has the comment
    return { error: null, text: "" };
  } catch (e) {
    return { error: e.message, text };          // rollback is automatic
  }
}, { error: null, text: "" });
```

## What to say in the interview
"use() lets me read a promise in render and lean on Suspense for loading, as long as the promise is stable. Actions give forms a first-class async path: useActionState returns the result and a pending flag, so I do not hand roll isSubmitting and error state. useOptimistic shows the expected result immediately and automatically reverts to the real state when the action settles, so rollback on failure is free. I update state after the await and return expected errors as state."

## Common mistakes
- Creating the promise inside the component that calls `use`, causing an infinite suspend loop.
- Calling `use` with no Suspense boundary above.
- Using `try/catch` around `use(promise)`. It does not work: use an error boundary.
- Calling `addOptimistic` outside an Action or after the `await`.
- Making the optimistic reducer impure (random ids, `Date.now()`), or mutating the list.
- Expecting the form to keep its values after submission (React resets it).
- Throwing for expected validation errors instead of returning them as state.

## Common follow-up questions
- How would this look with a Server Action in Next.js?
- What does `useFormStatus` give you that `isPending` does not?
- How do you handle multiple rapid submissions?
- When would you still use React Query instead of `use` and Suspense?
