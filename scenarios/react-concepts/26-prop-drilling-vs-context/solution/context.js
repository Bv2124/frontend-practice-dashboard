/**
 * WHAT:  Two small contexts (user, theme) with Provider components and guarded hooks.
 * WHY:   "Prop drilling vs Context" is a classic. Interviewers want to hear about
 *        re-render cost, splitting contexts and memoizing the value.
 * HOW:
 *   1. createContext makes the channel; the Provider publishes a value.
 *   2. A custom hook wraps useContext and throws outside a provider.
 *   3. Each context has ONE reason to change (theme toggles, user rarely changes).
 *   4. Values are memoized so consumers re-render only when the data really changes.
 * EDGE CASES: hook used outside provider, new object literal as value on each render,
 *             one giant context causing mass re-renders.
 */
import { createContext, useContext, useMemo, useState } from "react";

// STEP 1: the channels. `null` default so a missing provider is detectable.
// Analogy: a notice board. Anyone near it can read, nobody passes notes along.
const ThemeContext = createContext(null);
const UserContext = createContext(null);

// STEP 2: ThemeProvider owns the state that changes.
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  // COMMON MISTAKE: value={{ theme, toggleTheme: () => ... }} creates a new object
  // every render, so every consumer re-renders whenever this component's parent does.
  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
    }),
    [theme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// STEP 3: UserProvider just publishes what it is given. Kept SEPARATE from theme so a
// theme toggle does not re-render user consumers like Avatar.
export function UserProvider({ user, children }) {
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
}

// STEP 4: guarded hooks. INTERVIEW TIP: a hook per context hides the implementation,
// so you can later swap Context for a store without touching components.
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}

export function useUser() {
  const user = useContext(UserContext);
  if (!user) throw new Error("useUser must be used inside <UserProvider>");
  return user;
}
