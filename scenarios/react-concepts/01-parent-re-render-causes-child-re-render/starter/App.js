import { useRef, useState } from "react";
import "./styles.css";

// Render counter for the demo: a ref survives renders, and we bump it while rendering.
function useRenderCount() {
  const renders = useRef(0);
  renders.current += 1;
  return renders.current;
}

// A child that does NOT use any state of its parent.
function Child({ label }) {
  const renders = useRenderCount();
  console.log(`1. ${label} rendered (#${renders})`);
  return (
    <div className="box child">
      {label} rendered <span className="badge">{renders}</span>
    </div>
  );
}

// PANEL A: the problem. State and child live in the same component.
// PREDICT: click 5 times. What does the badge of Child A show?
function PanelA() {
  const [count, setCount] = useState(0);
  return (
    <section className="card">
      <h2>A. Naive</h2>
      <button onClick={() => setCount((c) => c + 1)}>Clicked {count}</button>
      <Child label="Child A" />
    </section>
  );
}

// PANEL B
// TODO: move the `count` state into its own small component (for example
// `ClickButton`) so PanelB itself never re-renders when the button is clicked.
function PanelB() {
  const [count, setCount] = useState(0);
  return (
    <section className="card">
      <h2>B. State moved down</h2>
      <button onClick={() => setCount((c) => c + 1)}>Clicked {count}</button>
      <Child label="Child B" />
    </section>
  );
}

// PANEL C
// TODO: create a `ClickCounter({ children })` component that owns the state and
// renders `{children}`. Then use <ClickCounter><Child label="Child C" /></ClickCounter>.
function PanelC() {
  const [count, setCount] = useState(0);
  return (
    <section className="card">
      <h2>C. Children as props</h2>
      <button onClick={() => setCount((c) => c + 1)}>Clicked {count}</button>
      <Child label="Child C" />
    </section>
  );
}

export default function App() {
  return (
    <>
      <PanelA />
      <PanelB />
      <PanelC />
    </>
  );
}
