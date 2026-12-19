import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./styles.css";

const ANCHOR_WIDTH = 120;

// Centers itself above the anchor, but it can only know its own width after it is in the DOM.
// TODO: switch the measuring effect from useEffect to useLayoutEffect, so the corrected
// position is rendered before the browser can paint the wrong one.
function Tooltip({ text }) {
  const tipRef = useRef(null);
  const [left, setLeft] = useState(0);
  console.log("1. tooltip render, left =", left);

  useEffect(() => {
    const width = tipRef.current.getBoundingClientRect().width;
    console.log("2. tooltip effect: measured width", width);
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
        background: "#222",
        color: "#fff",
        padding: "4px 10px",
        borderRadius: 6,
        fontSize: 13,
      }}
    >
      {text}
    </div>
  );
}

// PREDICT the order of the three logs (note: useEffect is written FIRST).
// TODO: add a useLayoutEffect that logs "B. layout effect" and check where it appears.
function OrderDemo() {
  console.log("A. render");
  useEffect(() => {
    console.log("C. effect");
  }, []);
  return <p className="muted">Open the console and compare the order of the logs.</p>;
}

export default function App() {
  const [show, setShow] = useState(false);
  return (
    <div className="card">
      <h1>useLayoutEffect vs useEffect</h1>
      <button onClick={() => setShow((s) => !s)}>{show ? "Hide" : "Show"}</button>
      {show && (
        <>
          <div style={{ position: "relative", width: ANCHOR_WIDTH, margin: "50px 0 10px 60px" }}>
            <div className="box" style={{ marginTop: 0, textAlign: "center" }}>
              anchor
            </div>
            <Tooltip text="A much longer tooltip text" />
          </div>
          <OrderDemo />
        </>
      )}
    </div>
  );
}
