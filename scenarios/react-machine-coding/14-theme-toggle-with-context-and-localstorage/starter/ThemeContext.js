import { createContext, useContext, useState } from "react";

// TODO: implement the theme context.
//  1. Read the initial theme (lazy useState): saved value in localStorage ("light" | "dark"),
//     else the OS preference via window.matchMedia("(prefers-color-scheme: dark)"), else "light".
//  2. useEffect: when `theme` changes set document.documentElement.dataset.theme
//     and save it with localStorage.setItem("theme", theme). Wrap storage in try/catch.
//  3. toggleTheme flips light <-> dark (functional update).
//  4. Memoize the context value (useMemo) and toggleTheme (useCallback).
//  5. useTheme() should throw if it is used outside a ThemeProvider.

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // For now the theme is fixed and the toggle does nothing.
  const [theme] = useState("light");
  const toggleTheme = () => {};

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  // TODO: throw an Error("useTheme must be used inside <ThemeProvider>") when the context is null.
  return useContext(ThemeContext);
}
