# Context re-render problem and splitting contexts

Context is not free: **every consumer re-renders whenever the context value changes**, even if it only reads a part of that value that did not change. Your job is to see the problem and fix it by splitting the context.

## The app

A small page with four context consumers and one component that uses no context:

| Component | Reads from context |
|---|---|
| `CounterDisplay` | the `count` |
| `ThemeLabel` | the `theme` |
| `CounterButtons` | only the actions `increment` / `decrement` |
| `ThemeToggle` | only the action `toggleTheme` |
| `StaticFooter` | nothing (plain component) |

Each one shows a little **renders: N** badge, so you can see which components re-render.

## Requirements

1. Run the starter and click **+1**, then **Toggle theme**. Notice that every context consumer re-renders every time, because everything lives in **one** context object that is re-created on every provider render.
2. Fix it by splitting the single context into **three**:
   - a `CountContext` that holds the count,
   - a `ThemeContext` that holds the theme,
   - an `ActionsContext` that holds `increment`, `decrement` and `toggleTheme` with **stable** identities.
3. Keep the provider in one place (`AppProviders`) that owns the state. Use `useReducer` for the count and `useState` for the theme.
4. Memoise any object you pass as a context `value` (`useMemo`) so it only changes when its data changes.
5. Keep all features working: counter buttons, theme toggle, and the displayed values.

## Expected render counts

Start from a fresh page (each badge shows `1`). Then:

| Action | CounterDisplay | ThemeLabel | CounterButtons | ThemeToggle | StaticFooter |
|---|---|---|---|---|---|
| Click **+1** (once) | 2 | 1 | 1 | 1 | 1 |
| Then click **Toggle theme** (once) | 2 | 2 | 1 | 1 | 1 |

(In the starter all four context consumers go up on every click.)

## Acceptance checklist
- [ ] Three contexts: count, theme, actions
- [ ] The actions value is created once and never changes
- [ ] Context values are memoised
- [ ] Clicking +1 re-renders only `CounterDisplay`
- [ ] Clicking Toggle theme re-renders only `ThemeLabel`

Open the console and the badges. This demo has no StrictMode, so counts are exact.
