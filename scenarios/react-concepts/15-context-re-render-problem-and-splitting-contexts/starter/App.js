import { createContext, useContext, useReducer, useRef, useState } from "react";
import "./styles.css";

// A tiny helper that counts how many times a component has rendered.
// (Counting in render is only OK for a demo like this.)
function useRenderCount() {
  const renders = useRef(0);
  renders.current += 1;
  return renders.current;
}

function Badge() {
  const renders = useRenderCount();
  return <span className="badge">renders: {renders}</span>;
}

// PROBLEM: ONE context that holds everything.
// TODO: split this into CountContext, ThemeContext and ActionsContext (see question.md).
const AppContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case "inc":
      return state + 1;
    case "dec":
      return state - 1;
    default:
      return state;
  }
}

function AppProviders({ children }) {
  const [count, dispatch] = useReducer(reducer, 0);
  const [theme, setTheme] = useState("light");

  // PROBLEM: a brand new object (and brand new functions) on EVERY render of this provider,
  // so every consumer re-renders whenever count OR theme changes.
  // TODO: build separate, memoised values with useMemo and give each context its own Provider.
  const value = {
    count,
    theme,
    increment: () => dispatch({ type: "inc" }),
    decrement: () => dispatch({ type: "dec" }),
    toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

function CounterDisplay() {
  const { count } = useContext(AppContext); // TODO: read from CountContext instead
  return (
    <div className="row">
      <span>Count: {count}</span>
      <Badge />
    </div>
  );
}

function ThemeLabel() {
  const { theme } = useContext(AppContext); // TODO: read from ThemeContext instead
  return (
    <div className={theme === "dark" ? "row dark" : "row"}>
      <span>Theme: {theme}</span>
      <Badge />
    </div>
  );
}

function CounterButtons() {
  const { increment, decrement } = useContext(AppContext); // TODO: read from ActionsContext instead
  return (
    <div className="row">
      <span>
        <button onClick={increment}>+1</button>
        <button onClick={decrement}>-1</button>
      </span>
      <Badge />
    </div>
  );
}

function ThemeToggle() {
  const { toggleTheme } = useContext(AppContext); // TODO: read from ActionsContext instead
  return (
    <div className="row">
      <button onClick={toggleTheme}>Toggle theme</button>
      <Badge />
    </div>
  );
}

// Uses no context at all, so it only renders once.
function StaticFooter() {
  return (
    <div className="row">
      <span className="muted">Static footer (no context)</span>
      <Badge />
    </div>
  );
}

export default function App() {
  return (
    <div className="card">
      <h1>Context re-renders</h1>
      <AppProviders>
        <CounterDisplay />
        <ThemeLabel />
        <CounterButtons />
        <ThemeToggle />
        <StaticFooter />
      </AppProviders>
      <p className="muted">Click the buttons and watch which badges go up.</p>
    </div>
  );
}
