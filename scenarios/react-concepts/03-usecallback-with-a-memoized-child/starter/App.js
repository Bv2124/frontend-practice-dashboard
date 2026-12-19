import { memo, useRef, useState } from "react";
import "./styles.css";

function useRenderCount() {
  const renders = useRef(0);
  renders.current += 1;
  return renders.current;
}

// A memoized button. It re-renders only when `label` or `onClick` change.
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

  // TODO 1: wrap this in useCallback so the memoized Button can skip renders.
  // Hint: use the functional update so you do not need `total` as a dependency.
  const handleAdd = () => setTotal((t) => t + 1);

  // TODO 2: wrap this in useCallback too. Which dependency does it need?
  // What would happen if you used an empty array here?
  const handleShow = () => console.log("2. current text is:", text);

  return (
    <div className="card">
      <h1>useCallback</h1>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="type here" />
      <p className="big">{total}</p>
      <div className="row">
        {/* Leave this one inline, it is the control group. */}
        <Button label="Inline" onClick={() => setTotal((t) => t + 1)} />
        <Button label="Add" onClick={handleAdd} />
        <Button label="Show text" onClick={handleShow} />
      </div>
      <p className="muted">Type, click Add, and watch the badges and the console.</p>
    </div>
  );
}
