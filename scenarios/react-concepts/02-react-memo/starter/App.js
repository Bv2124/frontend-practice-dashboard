import { useRef, useState } from "react";
import "./styles.css";

function useRenderCount() {
  const renders = useRef(0);
  renders.current += 1;
  return renders.current;
}

// Compare with MemoChild below. This one is plain on purpose.
function PlainChild({ name }) {
  const renders = useRenderCount();
  console.log(`1. PlainChild rendered (#${renders})`);
  return (
    <div className="box child">
      PlainChild "{name}" <span className="badge">{renders}</span>
    </div>
  );
}

// TODO 1: wrap this component with `memo(...)` so it skips renders when `name` is unchanged.
function MemoChild({ name }) {
  const renders = useRenderCount();
  console.log(`2. MemoChild rendered (#${renders})`);
  return (
    <div className="box child">
      MemoChild "{name}" <span className="badge">{renders}</span>
    </div>
  );
}

// TODO 2: wrap Badge with `memo(...)` too. Then predict: which of the three
// Badges below will still re-render, and why?
function Badge({ label, style }) {
  const renders = useRenderCount();
  console.log(`3. Badge "${label}" rendered (#${renders})`);
  return (
    <div className="box child" style={style}>
      Badge {label} <span className="badge">{renders}</span>
    </div>
  );
}

const TEAL = { color: "teal" };

export default function App() {
  const [count, setCount] = useState(0);

  // TODO 3: create a stable object with useMemo (import it) and pass it to the
  // last Badge instead of the inline object.
  const memoStyle = { color: "teal" };

  return (
    <div className="card">
      <h1>React.memo</h1>
      <button onClick={() => setCount((c) => c + 1)}>Increment ({count})</button>
      <PlainChild name="Ada" />
      <MemoChild name="Ada" />
      <Badge label="inline object" style={{ color: "teal" }} />
      <Badge label="constant object" style={TEAL} />
      <Badge label="useMemo object" style={memoStyle} />
    </div>
  );
}
