import { createContext, useContext, useState } from "react";

/**
 * WHAT:  A theme context: one Provider that owns the theme, and two consumers that
 *        read and change it without receiving any props.
 * WHY:   Context is the standard answer to prop drilling. Interviewers ask you to
 *        create, provide and consume a context in one go.
 * HOW:
 *   1. createContext with a default value (used when there is no Provider).
 *   2. ThemeProvider keeps the theme in state and provides { theme, toggle }.
 *   3. ThemeLabel and ThemeButton call useContext to read it.
 * EDGE CASES: a consumer outside a Provider gets the default value.
 */

// STEP 1: create the context. Analogy: the office Wi-Fi name that everyone can join.
// INTERVIEW TIP: the default is only used when NO Provider is above the consumer.
export const ThemeContext = createContext({ theme: "light", toggle: () => {} });

// STEP 2: the Provider component owns the state and shares it through `value`.
export function ThemeProvider({ initial = "light", children }) {
  const [theme, setTheme] = useState(initial);
  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  // COMMON MISTAKE: forgetting {children}. Nothing below the Provider would render.
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

// STEP 3: a consumer. It takes no props and still knows the theme.
export function ThemeLabel() {
  const { theme } = useContext(ThemeContext);
  return <p>Theme: {theme}</p>;
}

// STEP 4: another consumer. It uses the function from the same value.
export function ThemeButton() {
  const { toggle } = useContext(ThemeContext);
  return <button onClick={toggle}>Switch theme</button>;
}
