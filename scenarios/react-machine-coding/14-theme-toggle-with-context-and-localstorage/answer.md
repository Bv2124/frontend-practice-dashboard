# Theme toggle with Context and localStorage

**Context shares a value with every component below a provider without passing props through each level.** A theme is the textbook case: global, rarely changing, needed deep in the tree. `localStorage` makes the choice survive reloads.

## Analogy
Room temperature in a building. Every room reads the same thermostat (context) without a pipe running through each office (prop drilling), and the thermostat remembers its setting after a power cut (localStorage).

## Key points
- Three parts: `createContext`, a **Provider** component that owns the state, and a **custom hook** `useTheme()` that reads it (and throws a helpful error if the provider is missing).
- **Lazy initial state**: `useState(() => getInitialTheme())` runs once. Reading `localStorage` in render on every render would be slow, and an effect-based read would show the wrong theme for one frame.
- Priority: saved choice, then OS preference, then `"light"`. Validate the saved value (anything else is ignored).
- **Effect** to sync with the outside world: set `data-theme` on `<html>` and persist to `localStorage`. Styling with CSS variables means React re-renders nothing: the browser repaints.
- Wrap storage access in `try/catch`: Safari private mode, blocked cookies or quota errors can throw.
- **Performance**: every component reading the context re-renders when the value changes. Memoize the value object with `useMemo` and the function with `useCallback`, otherwise a parent re-render creates a new object each time and re-renders all consumers.
- Context is good for low-frequency global data. For fast changing state, use a store (Zustand, Redux) or split contexts.
- SSR note: the server cannot read localStorage, so frameworks inline a tiny script that sets `data-theme` before paint.

## What to say in the interview
"I create a ThemeContext, a provider that holds the theme in state with a lazy initializer that reads localStorage and falls back to the OS preference, and a `useTheme` hook that throws outside the provider. An effect writes the theme to the html data attribute and to localStorage, guarded with try/catch. The CSS uses variables so the switch is just an attribute. I memoize the value so consumers only re-render when the theme actually changes."

## Common mistakes
- Reading `localStorage` in an effect and `setState`, causing a flash of the wrong theme.
- Reading `localStorage` directly in the render body.
- Passing a new `{ theme, toggleTheme }` object on every render (all consumers re-render).
- No guard for a missing provider (`undefined` is destructured and crashes with a confusing error).
- Forgetting `try/catch` around storage.
- Storing the theme as a boolean string (`"true"`), then comparing wrongly.

## Common follow-up questions
- Why Context and not props, and when is Context the wrong tool?
- How do you prevent the flash of the wrong theme with SSR?
- How do you follow the OS setting live?
- How do you sync tabs with the `storage` event?
