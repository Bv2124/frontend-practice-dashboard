// TODO 1: create ThemeContext and UserContext with createContext(null).
// TODO 2: write ThemeProvider (state: theme, toggleTheme) and UserProvider (value: user).
//         Memoize each value with useMemo.
// TODO 3: write useTheme() and useUser() hooks that throw if used outside the provider.

export function ThemeProvider({ children }) {
  return children;
}

export function UserProvider({ user, children }) {
  return children;
}

export function useTheme() {
  return { theme: "light", toggleTheme() {} };
}

export function useUser() {
  return { name: "Ada Lovelace" };
}
