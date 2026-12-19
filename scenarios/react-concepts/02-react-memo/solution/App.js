/**
 * WHAT:  React.memo in action, and the three ways its props comparison fails or succeeds.
 * WHY:   Interviewers ask "when does memo not work?" to see if you understand
 *        referential equality, not just the API.
 * HOW:
 *   1. App re-renders on every click (it owns the counter).
 *   2. PlainChild has no memo -> renders every time.
 *   3. MemoChild (primitive prop) -> skipped, props are equal.
 *   4. Badge gets an object. Inline `{}` is a new object every render -> memo
 *      fails. A module constant or a useMemo value keeps the same reference.
 * EDGE CASES: functions and arrays behave like objects (use useCallback / useMemo).
 *             Passing `children` JSX also creates a new reference each render.
 */
import { memo, useMemo, useRef, useState } from "react";
import "./styles.css";

// Demo only: counts renders by mutating a ref while rendering.
function useRenderCount() {
  const renders = useRef(0);
  renders.current += 1;
  return renders.current;
}

// No memo: renders whenever App renders.
function PlainChild({ name }) {
  const renders = useRenderCount();
  console.log(`1. PlainChild rendered (#${renders})`);
  return (
    <div className="box child">
      PlainChild "{name}" <span className="badge">{renders}</span>
    </div>
  );
}

// STEP 1: wrap with memo. React compares old and new props with Object.is.
// "Ada" === "Ada", so React reuses the previous result. Receptionist analogy:
// same envelope as yesterday, so nothing to open.
const MemoChild = memo(function MemoChild({ name }) {
  const renders = useRenderCount();
  console.log(`2. MemoChild rendered (#${renders})`);
  return (
    <div className="box child">
      MemoChild "{name}" <span className="badge">{renders}</span>
    </div>
  );
});

// STEP 2: memo again. Whether it helps depends on what the PARENT passes in.
const Badge = memo(function Badge({ label, style }) {
  const renders = useRenderCount();
  console.log(`3. Badge "${label}" rendered (#${renders})`);
  return (
    <div className="box child" style={style}>
      Badge {label} <span className="badge">{renders}</span>
    </div>
  );
});

// STEP 3a: fix #1. A constant created once at module level never changes.
const TEAL = { color: "teal" };

export default function App() {
  const [count, setCount] = useState(0);

  // STEP 3b: fix #2. useMemo returns the same object until its deps change.
  // Use this when the object depends on props or state.
  const memoStyle = useMemo(() => ({ color: "teal" }), []);

  return (
    <div className="card">
      <h1>React.memo</h1>
      <button onClick={() => setCount((c) => c + 1)}>Increment ({count})</button>
      <PlainChild name="Ada" />
      <MemoChild name="Ada" />

      {/* COMMON MISTAKE: `{{ ... }}` is a NEW object on every App render,
          so Object.is(prev, next) is false and memo does nothing. */}
      <Badge label="inline object" style={{ color: "teal" }} />

      <Badge label="constant object" style={TEAL} />
      <Badge label="useMemo object" style={memoStyle} />
      {/* INTERVIEW TIP: memo is only as good as the stability of the props you pass. */}
    </div>
  );
}
