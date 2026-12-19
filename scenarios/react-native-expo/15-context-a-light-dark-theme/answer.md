# Context: a light/dark theme with useColorScheme

**A theme context holds the current mode and colours in one Provider so every component can read them without props.** In React Native the starting mode comes from `useColorScheme()` (the OS setting), and the user can override it with a toggle.

## Analogy
The theme is the **house lighting panel**. The OS sets a default (day or night scene) when you move in (`useColorScheme`), and a wall switch (`toggle`) lets you override it. Every lamp (component) is wired to the same panel, so one flip changes the whole house.

## Key points
- React Native has **no CSS cascade**: a child `Text` does not inherit colour from its parent `View`. Context is how themes reach every component.
- `useColorScheme()` returns `"light" | "dark" | null` and updates when the OS changes. In Expo set `"userInterfaceStyle": "automatic"` in `app.json` or the app stays light.
- Keep the mode in the Provider's `useState`, initialised from `useColorScheme()`. Derive the colours from the mode (`palettes[mode]`), do not store them separately.
- A custom `useTheme()` hook that throws when there is no Provider turns a silent bug into a clear error.
- Themed building blocks (`ThemedView`, `ThemedText`) keep screens free of colour logic.
- Real libraries: **React Navigation** has its own `ThemeProvider`, `DefaultTheme` and `DarkTheme` (`useTheme()` gives `colors.background`, `colors.text`); **Expo Router** uses it too. `Appearance.setColorScheme()` can force a scheme app wide.
- Persist the user's override with AsyncStorage and read it before the first paint, or the app flashes the wrong theme.

## What to say in the interview
"I keep the mode in a ThemeProvider with `useState`, initialised from `useColorScheme()` so we respect the OS. The Provider shares `{ mode, colors, toggle }` and I wrap `useContext` in a `useTheme` hook that throws if there is no Provider. Because RN has no style inheritance, I build `ThemedText` and `ThemedView` that read the theme. I would memoise the value if renders matter and persist the user's override."

## Common mistakes
- Hard-coding colours in every screen, so changing the theme means editing everything.
- Expecting children to inherit text colour (that is the web, not RN).
- Not handling `useColorScheme()` returning `null`.
- Storing `colors` in state as well as `mode` (two sources of truth).
- A `useTheme` that silently returns `undefined` outside the Provider.
- Forgetting `userInterfaceStyle` in `app.json`, so `useColorScheme` always says `light`.

## Syntax cheat sheet
```jsx
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const scheme = useColorScheme();
  const [mode, setMode] = useState(scheme ?? "light");
  const toggle = () => setMode((m) => (m === "light" ? "dark" : "light"));
  return (
    <ThemeContext.Provider value={{ mode, colors: palettes[mode], toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function ThemedText({ style, ...props }) {
  const { colors } = useTheme();
  return <Text style={[{ color: colors.text }, style]} {...props} />;
}
```
Why: one owner of the mode, and small themed components that every screen reuses.

## Common follow-up questions
- How do you follow later OS changes but keep a manual override? (`null` override means "system")
- How do you stop all consumers re-rendering? (`useMemo` on the value, split state and actions)
- How does React Navigation's theme fit in? (pass your colours to `<ThemeProvider value={...}>` / `NavigationContainer theme`)
- How do you test themed colours? (`toHaveStyle("color: rgb(...)")` on react-native-web)
