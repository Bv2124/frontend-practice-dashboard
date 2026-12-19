# Zustand store

**Zustand is a tiny state library: a store is a hook, and components subscribe to exactly the slice they select.** No provider, no reducers, no boilerplate.

## Analogy
Zustand is a **shared whiteboard in the hallway**. Anybody can walk up and read or write on it (no need to be introduced by a parent). Each reader only watches the one line they care about, and is called over only when THAT line changes.

## Key points
- `create((set, get) => ({ ... }))` returns a hook `useStore`. State and actions live together.
- `set(partial)` or `set((state) => partial)` shallow merges. Nested objects must be copied by you.
- **Selectors decide re-renders**: `useStore((s) => s.count)` re-renders only when `count` changes (compared with `Object.is`).
- Select actions separately or with the whole store? Actions are stable, so `useStore((s) => s.addTask)` never causes a re-render.
- Selectors that return a **new object or array** need `useShallow` (Zustand 5), or the component loops or re-renders forever.
- No `<Provider>`: the store is a module singleton. That is great for apps, but remember tests need `setState` to reset between tests.
- Works outside React: `useStore.getState()`, `useStore.setState()`, `useStore.subscribe()`.
- Middleware: `persist` (localStorage), `devtools` (Redux DevTools), `immer`.
- Derive values with selectors. Do not store `remaining` next to `tasks`.

## What to say in the interview
"I would use Zustand for shared client state when Redux feels heavy. I keep the data and the actions together in one store, and every component subscribes with a selector, so only the parts that use a changed value re-render. For derived arrays I wrap the selector in useShallow. I add the persist middleware with partialize to save just the data. It also works outside React, which is handy for services and tests."

## Common mistakes
- `const store = useStore()`: subscribes to every change, so the component re-renders on everything.
- Returning a fresh array from a selector without `useShallow` (infinite loop warning in v5).
- Mutating nested state: `set((s) => { s.tasks.push(x); return s; })`. The reference is unchanged, nothing re-renders.
- Persisting everything, including transient UI state or large caches.
- Putting server data in Zustand when TanStack Query or RTK Query would handle caching for you.

## Common follow-up questions
- Zustand vs Redux Toolkit vs Context: how do you choose?
- How does persist handle versioning and migrations?
- How do you reset the store between unit tests?
- How would you split one store into slices?
