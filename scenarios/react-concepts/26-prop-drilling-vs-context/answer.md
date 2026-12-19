# Prop drilling vs Context

**Prop drilling is passing props through several layers of components that do not use them, just to reach a deep child.** Context lets a provider make a value available to any descendant, skipping the layers in between.

## Analogy
Passing a note down a long row of people so the person at the end can read it (drilling), versus pinning it on a notice board everyone can see (Context).

## Key points
- Drilling is **fine** for one or two levels. It is explicit and easy to trace. Fix it when props pile up and middle components only forward them.
- **Context** has three parts: `createContext`, a `Provider` with a `value`, and `useContext` in consumers (wrapped in a custom hook).
- Good fit: theme, current user, locale, feature flags, router, form context. Values read widely and changed rarely.
- **Re-renders**: when the provider's `value` changes (by `Object.is`), **every consumer re-renders**, even if it uses a part that did not change, and `React.memo` does not stop it.
- So: **split contexts** by update frequency (theme vs user vs cart), **memoize** the value object (`useMemo`), and keep state close to where it changes.
- A `value={{ a, b }}` literal creates a new object each render, so all consumers re-render whenever the provider's parent does.
- **Composition** is an alternative: pass the deep element as `children` or a slot (see "Composition with children"), so middle layers never see the data.
- For frequent or complex updates use a store (Zustand, Redux, signals) with selectors.
- Add a custom hook with a guard (`useTheme`) so misuse fails with a clear message and you can later swap the implementation.

## What to say in the interview
"I tolerate a bit of drilling, but when props only pass through, I use Context for stable, widely read values like theme and user. I wrap it in a provider component and a guarded hook, memoize the value, and split contexts by how often they change, because every consumer re-renders on a value change. For frequently changing state I prefer a store with selectors, or composition if it removes the drilling."

## Common mistakes
- Putting all app state in one giant context, so every change re-renders everything.
- Passing a fresh object literal as `value` on every render.
- Using Context for high-frequency state like input text or mouse position.
- Calling `useContext` outside a provider and getting `undefined` with no error.
- Reaching for Context before trying composition or just moving state down.

## Common follow-up questions
- How do you avoid re-rendering all consumers when only part of the value changes?
- Context vs Redux/Zustand: when do you pick which?
- How do you test a component that reads a context?
- What does the default value of `createContext` do?
