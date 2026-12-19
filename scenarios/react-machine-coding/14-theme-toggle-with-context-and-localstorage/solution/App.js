/**
 * WHAT:  A light/dark theme shared through React Context and saved in localStorage.
 * WHY:   Context is the standard answer for global, rarely changing data. Interviewers also
 *        check the details: lazy init, effect sync, memoized value and safe storage access.
 * HOW:   (the logic lives in ThemeContext.js, this file only CONSUMES it)
 *   1. <ThemeProvider> wraps the app once, at the top.
 *   2. Any component, however deep, calls useTheme() to read the theme or toggle it.
 *   3. No props are passed through Header: that is the "prop drilling" Context removes.
 * EDGE CASES: see ThemeContext.js (storage errors, missing provider, OS preference).
 */
import { ThemeProvider, useTheme } from "./ThemeContext";
import "./styles.css";

// STEP 1: a consumer. It sits deep in the tree and needs no props.
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const next = theme === "light" ? "dark" : "light";

  return (
    <button type="button" onClick={toggleTheme}>
      Switch to {next} theme
    </button>
  );
}

// Header passes NOTHING down. Without Context we would pass `theme` and `toggleTheme`
// through every level between App and the button.
function Header() {
  return (
    <header className="header">
      <h1>My app</h1>
      <ThemeToggle />
    </header>
  );
}

// STEP 2: a second consumer proves the value is shared, not copied.
function Status() {
  const { theme } = useTheme();
  return <p className="muted">Current theme: {theme}</p>;
}

export default function App() {
  // STEP 3: the provider goes ABOVE every component that calls useTheme().
  // INTERVIEW TIP: "Consumers re-render when the context value changes, so keep the
  // provider high but the value small and memoized."
  return (
    <ThemeProvider>
      <div className="page">
        <Header />
        <section className="panel">
          <h2>Hello</h2>
          <p>This panel uses CSS variables, so it changes colour with the theme.</p>
          <Status />
        </section>
        <section className="panel">
          <p className="muted">Toggle the theme, then refresh the preview. It should be remembered.</p>
        </section>
      </div>
    </ThemeProvider>
  );
}
