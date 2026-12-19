/**
 * WHAT:  A self-measuring tooltip implemented with useEffect and useLayoutEffect,
 *        plus a log demo of the order in which hooks run.
 * WHY:   "What is the difference between useEffect and useLayoutEffect?" is a
 *        standard question. The measure-then-position case is THE use case.
 * HOW:
 *   1. makeTooltip builds the same component twice, only the hook differs.
 *   2. The tooltip renders with left = 0, measures its own width in the effect and
 *      sets state, so it renders a second time at the right position.
 *   3. useLayoutEffect: that second render happens before the browser paints.
 *   4. OrderDemo logs render -> layout effect -> effect.
 * EDGE CASES: layout effects block painting (keep them tiny) and do not run in SSR.
 */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./styles.css";

const ANCHOR_WIDTH = 120;

// STEP 1: one factory, two components. `useMeasure` is either useEffect or
// useLayoutEffect. Both hooks have the same signature.
function makeTooltip(useMeasure, name) {
  return function Tooltip({ text }) {
    const tipRef = useRef(null);
    const [left, setLeft] = useState(0);
    console.log(`1. [${name}] render, left =`, left);

    // STEP 2: measure, then position.
    // INTERVIEW TIP: with useLayoutEffect the setLeft below is processed
    // synchronously BEFORE the browser paints, so the user never sees left = 0.
    // With useEffect the browser is allowed to paint first (possible flicker).
    // Analogy: fixing the stage set behind a closed curtain vs after it opened.
    useMeasure(() => {
      const width = tipRef.current.getBoundingClientRect().width;
      console.log(`2. [${name}] measured width`, width, "(DOM exists)");
      setLeft((ANCHOR_WIDTH - width) / 2);
    }, []);

    return (
      <div
        ref={tipRef}
        style={{
          position: "absolute",
          top: -36,
          left,
          whiteSpace: "nowrap",
          background: name === "useLayoutEffect" ? "#1b7f3b" : "#222",
          color: "#fff",
          padding: "4px 10px",
          borderRadius: 6,
          fontSize: 13,
        }}
      >
        {text}
      </div>
    );
  };
}

const TooltipWithEffect = makeTooltip(useEffect, "useEffect");
const TooltipWithLayoutEffect = makeTooltip(useLayoutEffect, "useLayoutEffect");

// STEP 3: the order of hooks inside ONE commit. The useEffect is written first,
// but layout effects always run before passive effects.
function OrderDemo() {
  console.log("3. render");
  useEffect(() => {
    console.log("5. useEffect (passive, after layout effects)");
  }, []);
  useLayoutEffect(() => {
    console.log("4. useLayoutEffect (DOM is ready, browser has not painted)");
  }, []);
  return <p className="muted">Console order: render, layout effect, effect.</p>;
}

function Anchor({ label, children }) {
  return (
    <div style={{ position: "relative", width: ANCHOR_WIDTH, margin: "50px 0 10px 60px" }}>
      <div className="box" style={{ marginTop: 0, textAlign: "center" }}>
        {label}
      </div>
      {children}
    </div>
  );
}

export default function App() {
  const [show, setShow] = useState(false);
  return (
    <div className="card">
      <h1>useLayoutEffect vs useEffect</h1>
      <button onClick={() => setShow((s) => !s)}>{show ? "Hide" : "Show"}</button>
      {show && (
        <>
          <Anchor label="useEffect">
            <TooltipWithEffect text="A much longer tooltip text" />
          </Anchor>
          <Anchor label="useLayoutEffect">
            <TooltipWithLayoutEffect text="A much longer tooltip text" />
          </Anchor>
          <OrderDemo />
        </>
      )}
      {/* COMMON MISTAKE: using useLayoutEffect for fetching or subscriptions.
          It blocks painting. Default to useEffect. */}
    </div>
  );
}
