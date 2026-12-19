# useContext: share a value without props

**Context lets a Provider hand a value to every component below it, so you can skip passing props through each level.** You create it with `createContext`, supply it with `Provider value={...}` and read it with `useContext`.

## Analogy
Context is the **office Wi-Fi**. The router (Provider) broadcasts once, and any laptop in range (consumer) connects, no matter how many rooms (components) are in between. Nobody hands a cable from desk to desk (props).

## Key points
- `createContext(defaultValue)`: the default only applies when there is **no Provider above**.
- `<Ctx.Provider value={v}>` (in React 19 you can also write `<Ctx value={v}>`).
- `useContext(Ctx)` returns the nearest Provider's `value` and re-renders when it changes.
- Put state in the Provider component and pass `{ data, actions }` as the value.
- Great for theme, current user, locale. For fast changing or large state, prefer a store.
- Every consumer re-renders when the `value` reference changes. A new object each render means all consumers re-render.

## What to say in the interview
"Context removes prop drilling for values many components need, like theme or the signed-in user. I create the context, write a Provider component that owns the state, and read it with `useContext`. I keep the value small and stable, and I would reach for a store if updates are frequent, because every consumer re-renders when the value changes."

## Common mistakes
- Forgetting the Provider, so consumers silently get the default.
- Passing a brand new object as `value` on every render when it is not needed (`useMemo` it if it matters).
- Putting fast changing state (like mouse position) in context.
- Calling `useContext` with the Provider component instead of the context object.

## Syntax cheat sheet
```jsx
export const ThemeContext = createContext({ theme: "light", toggle: () => {} });

export function ThemeProvider({ initial = "light", children }) {
  const [theme, setTheme] = useState(initial);
  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

const { theme } = useContext(ThemeContext);   // in any child, no props
```
Why: the Provider is the single owner of the state, and `useContext` is a direct line to it from any depth.

## Common follow-up questions
- How do you avoid re-rendering all consumers? (split contexts, `useMemo`, a store with selectors)
- Context vs Redux/Zustand: when do you switch?
- Can you have several Providers of the same context? (yes, the nearest one wins)
