# Context re-render problem and splitting contexts

**When a context value changes, React re-renders every component that calls `useContext` on it, no matter which part of the value it reads.** Fix it by splitting the context by update frequency and keeping callbacks in their own stable context.

## Analogy
A school bell. If one bell rings for every announcement (lunch, fire drill, a lost sweater), every classroom stops. With separate bells per topic, only the people who care stop what they are doing.

## Key points
- `useContext(Ctx)` subscribes to the whole `value`. React compares it with `Object.is`. An inline `{ count, theme, increment }` is a **new object on every provider render**, so every consumer re-renders.
- `React.memo` does NOT help a component that itself calls `useContext`: the context change bypasses props comparison.
- **Split contexts** by what changes together: data that changes often (count) apart from data that rarely changes (theme).
- **Separate state from actions**: functions can be made stable (`dispatch` and `setState` are already stable; wrap others in `useCallback` or put them in `useMemo` with `[]`). A component that only needs actions never re-renders from data changes.
- **Memoise the value** with `useMemo` so the provider re-rendering for any other reason does not change the identity.
- Components passed as `children` into a provider are created by the parent and are the same element between renders, so they are skipped unless they consume the changed context.
- If you need fine grained subscriptions (select a slice of a big object), use a store with selectors (Zustand, Redux, `useSyncExternalStore`) instead of Context.
- Do not over split: a rarely changing value in a single context is fine. Measure first with the Profiler.

## What to say in the interview
"Context has no selectors: any change to the value re-renders every consumer. In the demo one context holds the count, the theme and the callbacks as a fresh object, so a counter click re-renders the theme label too. I split it into a count context, a theme context and an actions context. The actions are stable because dispatch and set state never change, so buttons never re-render. I also memoise each value so unrelated provider renders do not change it. For really hot state I would use a store with selectors instead."

## Common mistakes
- Putting `value={{ a, b, fn }}` directly in the JSX of a provider.
- Believing `React.memo` shields a component from context changes.
- Putting rarely changing config and fast changing state in the same context.
- Splitting everything into dozens of contexts without measuring.
- Forgetting `useCallback` for functions inside a memoised value (the memo is then useless).

## Common follow-up questions
- Why do `children` not re-render with the provider?
- Context vs Redux / Zustand for frequent updates?
- How do you measure unnecessary renders (React DevTools Profiler)?
