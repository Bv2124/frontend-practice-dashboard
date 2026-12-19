/**
 * WHAT:  ThemeContext: a provider that owns the theme and a hook to read it.
 * WHY:   Shows Context end to end: createContext, Provider, custom hook, lazy state,
 *        effect sync with the outside world (DOM + localStorage) and memoization.
 * HOW:
 *   1. Initial theme = saved choice, else the OS preference, else "light" (lazy useState).
 *   2. An effect copies the theme to <html data-theme> and to localStorage.
 *   3. The value object is memoized so consumers re-render only when the theme changes.
 *   4. useTheme() throws a clear error if the provider is missing.
 * EDGE CASES: invalid saved value, storage that throws, no matchMedia, StrictMode.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "theme";

// STEP 1: the context. `null` means "no provider above me", which useTheme() can detect.
const ThemeContext = createContext(null);

// Work out the starting theme. Runs ONCE (lazy initializer), not on every render.
function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    // Never trust storage: ignore anything that is not exactly "light" or "dark".
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Storage can throw (private mode, blocked). Carry on with the fallbacks.
  }
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
  return prefersDark ? "dark" : "light";
}

export function ThemeProvider({ children }) {
  // STEP 2: state with a lazy initializer.
  // COMMON MISTAKE: useState("light") + an effect that reads localStorage. The first paint
  // would be light, then flash to dark. Reading it during the first render avoids that.
  const [theme, setTheme] = useState(getInitialTheme);

  // STEP 3: sync with the outside world. Analogy: the thermostat remembers its setting.
  useEffect(() => {
    // CSS variables listen to [data-theme="dark"], so the browser repaints, no re-render.
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore: the theme still works for this session, it just is not remembered.
    }
  }, [theme]);

  // STEP 4: stable function and value.
  // COMMON MISTAKE: value={{ theme, toggleTheme }} written inline. A new object every render
  // would re-render EVERY consumer whenever the provider's parent re-renders.
  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }, []);
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// STEP 5: the hook. Components never import ThemeContext directly.
export function useTheme() {
  const context = useContext(ThemeContext);
  // INTERVIEW TIP: failing loudly beats "Cannot destructure property of null".
  if (context === null) {
    throw new Error("useTheme must be used inside <ThemeProvider>");
  }
  return context;
}
