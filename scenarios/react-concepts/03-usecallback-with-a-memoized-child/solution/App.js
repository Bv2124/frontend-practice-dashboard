/**
 * WHAT:  useCallback keeping a callback prop stable for a React.memo child.
 * WHY:   Shows you know that memo needs stable props, and that dependency
 *        arrays decide how long a callback stays the same.
 * HOW:
 *   1. Button is wrapped in memo: it re-renders only when its props change.
 *   2. "Inline" gets a new arrow function each render -> memo is useless.
 *   3. "Add" uses useCallback with [] and a functional update -> never changes.
 *   4. "Show text" reads `text`, so it needs [text] and changes with it.
 * EDGE CASES: an empty [] while reading `text` would log "" forever (stale closure).
 */
import { memo, useCallback, useRef, useState } from "react";
import "./styles.css";

// Demo only: counts renders by mutating a ref while rendering.
function useRenderCount() {
  const renders = useRef(0);
  renders.current += 1;
  return renders.current;
}

// STEP 1: a memoized child. memo compares label and onClick with Object.is.
const Button = memo(function Button({ label, onClick }) {
  const renders = useRenderCount();
  console.log(`1. Button "${label}" rendered (#${renders})`);
  return (
    <button onClick={onClick}>
      {label} <span className="badge">{renders}</span>
    </button>
  );
});

export default function App() {
  const [total, setTotal] = useState(0);
  const [text, setText] = useState("");

  // STEP 2: stable callback. The functional update means we never read `total`
  // from the closure, so the dependency array can be empty and the function
  // keeps the same identity for the whole life of the component.
  // INTERVIEW TIP: "functional update + useCallback" is the standard combo.
  const handleAdd = useCallback(() => setTotal((t) => t + 1), []);

  // STEP 3: this callback READS `text`, so `text` is a dependency.
  // COMMON MISTAKE: [] here would freeze the first value (stale closure) and the
  // console would always print an empty string.
  // Trade-off: a new function per keystroke, so this button re-renders when
  // typing. That is correct, the callback really did change.
  const handleShow = useCallback(() => console.log("2. current text is:", text), [text]);

  return (
    <div className="card">
      <h1>useCallback</h1>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="type here" />
      <p className="big">{total}</p>
      <div className="row">
        {/* New arrow function every render: memo can never skip this button. */}
        <Button label="Inline" onClick={() => setTotal((t) => t + 1)} />
        <Button label="Add" onClick={handleAdd} />
        <Button label="Show text" onClick={handleShow} />
      </div>
      <p className="muted">
        Type "abc" and click Add twice: Inline = 6, Add = 1, Show text = 4.
      </p>
    </div>
  );
}
