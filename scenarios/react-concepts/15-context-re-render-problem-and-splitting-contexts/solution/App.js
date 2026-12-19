/**
 * WHAT:  A demo of the Context re-render problem and its fix: splitting one big
 *        context into a count context, a theme context and a stable actions context.
 * WHY:   "Why does my whole tree re-render when I change one value in context?" is a
 *        favourite senior React question. It tests how Context really works.
 * HOW:
 *   1. Every useContext(Ctx) consumer re-renders when Ctx's value changes (Object.is).
 *   2. So we create one context per kind of data: count, theme, and actions.
 *   3. The actions value is created once, because dispatch and setState are stable.
 *   4. Each data value is memoised with useMemo so only a real change makes a new value.
 *   5. Badges show how many times each component rendered (no StrictMode, so exact).
 * EDGE CASES: consumers used outside the provider (we throw a clear error), values that
 *             must stay stable between unrelated renders.
 */
import { createContext, useContext, useMemo, useReducer, useRef, useState } from "react";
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

// STEP 1: three contexts instead of one.
// Analogy: separate school bells per topic, so only interested classrooms stop.
const CountContext = createContext(null);
const ThemeContext = createContext(null);
const ActionsContext = createContext(null);

// A small helper so a missing provider gives a clear error, not "cannot read X of null".
function useRequired(context, name) {
  const value = useContext(context);
  if (value === null) throw new Error(`${name} must be used inside <AppProviders>`);
  return value;
}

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

  // STEP 2: data values are objects, so memoise them.
  // COMMON MISTAKE: value={{ count }} inline makes a new object on EVERY provider render,
  // so every consumer re-renders even when count did not change.
  const countValue = useMemo(() => ({ count }), [count]);
  const themeValue = useMemo(() => ({ theme }), [theme]);

  // STEP 3: actions never change. dispatch and setTheme are guaranteed stable by React,
  // so the dependency array is empty and the object is created exactly once.
  // INTERVIEW TIP: "separate state from actions" lets button-only components skip renders.
  const actions = useMemo(
    () => ({
      increment: () => dispatch({ type: "inc" }),
      decrement: () => dispatch({ type: "dec" }),
      toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
    }),
    []
  );

  // STEP 4: nest the providers. Order does not matter, they are independent.
  return (
    <ActionsContext.Provider value={actions}>
      <CountContext.Provider value={countValue}>
        <ThemeContext.Provider value={themeValue}>{children}</ThemeContext.Provider>
      </CountContext.Provider>
    </ActionsContext.Provider>
  );
}

// STEP 5: each consumer now subscribes only to what it really reads.
function CounterDisplay() {
  const { count } = useRequired(CountContext, "CounterDisplay");
  return (
    <div className="row">
      <span>Count: {count}</span>
      <Badge />
    </div>
  );
}

function ThemeLabel() {
  const { theme } = useRequired(ThemeContext, "ThemeLabel");
  return (
    <div className={theme === "dark" ? "row dark" : "row"}>
      <span>Theme: {theme}</span>
      <Badge />
    </div>
  );
}

// Reads only actions (a value that never changes), so this component never re-renders
// because of the count or the theme.
function CounterButtons() {
  const { increment, decrement } = useRequired(ActionsContext, "CounterButtons");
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
  const { toggleTheme } = useRequired(ActionsContext, "ThemeToggle");
  return (
    <div className="row">
      <button onClick={toggleTheme}>Toggle theme</button>
      <Badge />
    </div>
  );
}

// Uses no context at all, so it only renders once.
// It is passed as a child, so the provider's state changes do not re-render it either:
// the element is created by App, which does not re-render.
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
      <p className="muted">Click +1: only the count display's badge goes up. Toggle theme: only the theme label's.</p>
    </div>
  );
}
