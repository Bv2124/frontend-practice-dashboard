# Todo with localStorage persistence

**Persistence means state is initialised from storage once and written back whenever it changes.** A `useLocalStorage` hook hides that detail so components keep using plain `[value, setValue]`.

## Analogy
Think of a **notebook you keep in your bag**. When you sit down (mount) you open the notebook once and copy its notes onto your desk (lazy initial state). Whenever the desk changes you copy it back into the notebook (effect). If the notebook is damaged you start with a blank page instead of panicking.

## Key points
- `localStorage` is **synchronous** and stores **strings only**. Use `JSON.stringify` and `JSON.parse`.
- **Lazy initial state**: `useState(() => load())`. Passing `useState(load())` would parse on every render.
- **Defensive loading**: `try/catch` around `JSON.parse`, then check `Array.isArray(...)`. Users, extensions and old versions can leave anything there. Also `setItem` can throw (quota exceeded, private mode), so wrap saving too.
- **Write in an effect** that depends on the value, not inside every handler. One place, no forgotten calls.
- A **custom hook** `useLocalStorage(key, initial)` returns the same tuple as `useState`. Components stay storage agnostic and it is trivial to reuse.
- Derived data: the visible list (filter) and "items left" come from `todos`, not state.
- Ids: a counter or `crypto.randomUUID()`. Because ids survive refreshes, derive the next id from the loaded data or use `randomUUID`.
- Multi tab sync: listen to the `storage` event (it fires in the OTHER tabs). SSR: `localStorage` is undefined on the server, so read inside an effect or guard with `typeof window`.
- StrictMode runs effects twice in dev. Writing the same JSON twice is harmless (idempotent), which is another reason to write state, not increments.
- Never store secrets or tokens that must stay private in `localStorage`: any script on the page can read it.

## What to say in the interview
"I extract a `useLocalStorage` hook. It reads once with lazy initial state inside a try/catch and validates the result, then a `useEffect` writes the JSON back whenever the value changes. The todo component just calls the hook like `useState`. Filtering and the remaining count are derived. I would mention the `storage` event for multi tab sync, SSR guards, versioned keys for migrations, and that localStorage is synchronous and not for sensitive data."

## Common mistakes
- `useState(JSON.parse(localStorage.getItem(key)))`: parses on every render and crashes on `null` or bad JSON.
- Forgetting `JSON.stringify` and storing `"[object Object]"`.
- Persisting in some handlers but not others.
- Not validating the loaded shape.
- Mutating the array and calling `setTodos` with the same reference, so the effect never runs.

## Common follow-up questions
- How do you sync two tabs?
- How do you handle SSR / Next.js hydration mismatches?
- How do you migrate stored data after a release?
- When would you choose IndexedDB or a server instead?
