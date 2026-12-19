import { createContext, useContext, useState } from "react";

// TODO 1: create the context with a default value (used when there is no Provider above):
//         export const ThemeContext = createContext({ theme: "light", toggle: () => {} });
export const ThemeContext = null;

export function ThemeProvider({ initial = "light", children }) {
  const [theme, setTheme] = useState(initial);
  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  // TODO 2: wrap the children in the Provider and share the value:
  //         return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
  void toggle;
  return <>{children}</>;
}

export function ThemeLabel() {
  // TODO 3: read the theme from the context: const { theme } = useContext(ThemeContext);
  void useContext;
  const theme = "?";
  return <p>Theme: {theme}</p>;
}

export function ThemeButton() {
  // TODO 4: read toggle from the context: const { toggle } = useContext(ThemeContext);
  //         then use it: <button onClick={toggle}>
  return <button>Switch theme</button>;
}
