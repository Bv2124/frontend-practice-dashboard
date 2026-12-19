# Context: a light/dark theme with useColorScheme

Finish `Theme.jsx`: a theme context for a React Native app. The starting mode comes from the phone's setting (`useColorScheme()`), the user can toggle it, and themed building blocks change colour. The tests in `Theme.test.jsx` are given (they mock `useColorScheme`).

| Piece | Requirement |
|---|---|
| `ThemeContext` | `createContext(null)` |
| `ThemeProvider({ children })` | `mode` state starting from `useColorScheme()` (fall back to `"light"` when it returns `null`); provides `{ mode, colors, toggle }` |
| `palettes` | given: `light` and `dark`, each with `background` and `text` |
| `useTheme()` | returns the context value; **throws** `useTheme must be used inside ThemeProvider` when there is no Provider |
| `ThemedView` | a `View` with `backgroundColor` from the theme; extra props and `style` still work |
| `ThemedText` | a `Text` with `color` from the theme |
| `ThemeToggle` | a button `Toggle theme` that calls `toggle` |

## Syntax you need (React Native)

```jsx
import { Text, useColorScheme, View } from "react-native";

const scheme = useColorScheme();        // "light" | "dark" | null  (the OS setting)

const ThemeContext = createContext(null);
function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used inside ThemeProvider");
  return value;
}

<View style={[{ backgroundColor: colors.background }, style]} {...props} />   // style array: later wins
```

React Native specifics: there is no CSS, only `style` objects, and no cascading, so a child does not inherit a parent's text colour. That is why every themed component reads the theme itself (or from context). `useColorScheme` is a hook from `react-native` and re-renders when the OS appearance changes.

## How it is checked

- `useTheme` outside a Provider throws a clear error
- the initial mode comes from `useColorScheme()` (and falls back to light on `null`)
- `ThemedView` and `ThemedText` get their colours from the active palette (asserted with `toHaveStyle` and `rgb(...)` values)
- `ThemeToggle` flips the mode and every themed component updates together
