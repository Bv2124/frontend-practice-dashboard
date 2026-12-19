/**
 * WHAT:  Three ways to see (and stop) a child re-rendering because its parent did.
 * WHY:   "Why did my component re-render?" is the most common React performance
 *        question. It shows you understand what triggers a render.
 * HOW:
 *   1. A render counter (useRef) and a labelled console.log show every render.
 *   2. Panel A: state and child in one component -> child renders on every click.
 *   3. Panel B: state moved into ClickButton -> the parent never re-renders.
 *   4. Panel C: ClickCounter receives the child as `children` -> same element
 *      object every time, so React skips it.
 * EDGE CASES: StrictMode would double the counters (index.js has no StrictMode here).
 */
import { useRef, useState } from "react";
import "./styles.css";

// Render counter for the demo: a ref survives renders, and we bump it while rendering.
// COMMON MISTAKE: never mutate refs during render in real code. Demo only.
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

// STEP 1: the problem. Setting state re-renders PanelA, and a re-render of a
// component re-runs every child it renders, props changed or not.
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

// STEP 2: state colocation. The state lives in a tiny component, so only
// ClickButton re-renders. PanelB (and therefore Child B) is untouched.
// INTERVIEW TIP: "keep state as close as possible to where it is used".
function ClickButton() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount((c) => c + 1)}>Clicked {count}</button>;
}

function PanelB() {
  return (
    <section className="card">
      <h2>B. State moved down</h2>
      <ClickButton />
      <Child label="Child B" />
    </section>
  );
}

// STEP 3: children as props. ClickCounter owns the state and renders {children}.
// The <Child /> element is created by PanelC, which never re-renders, so React
// receives the very same element object and bails out of re-rendering it.
// Analogy: the shop assistant restocks the shelf, but the shop window (children)
// was dressed by the owner and is left alone.
function ClickCounter({ children }) {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button onClick={() => setCount((c) => c + 1)}>Clicked {count}</button>
      {children}
    </div>
  );
}

function PanelC() {
  return (
    <section className="card">
      <h2>C. Children as props</h2>
      <ClickCounter>
        <Child label="Child C" />
      </ClickCounter>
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
