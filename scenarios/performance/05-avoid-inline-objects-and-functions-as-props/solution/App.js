/**
 * WHAT:  Three memoised children whose props are made referentially stable, so an
 *        unrelated parent re-render no longer re-renders them.
 * WHY:   "I added React.memo but nothing changed" is the classic follow-up. The
 *        answer is inline objects and functions, and interviewers expect you to know it.
 * HOW:
 *   1. Static object -> hoist to module level (created once).
 *   2. Derived object -> useMemo with the primitives it is built from.
 *   3. Function -> useCallback with a functional state update (no dependencies).
 *   4. Each child keeps memo and shows how many times it rendered.
 * EDGE CASES: an empty dependency array on derived data (stale values), a callback
 *             that depends on changing state, StrictMode double renders.
 */
import { memo, useCallback, useMemo, useRef, useState } from "react";
import "./styles.css";

// Demo only: counts renders by mutating a ref while rendering.
function useRenderCount() {
  const renders = useRef(0);
  renders.current += 1;
  return renders.current;
}

// STEP 1: a style that never changes lives OUTSIDE the component.
// Created once when the file loads, so the reference is always the same.
const BADGE_STYLE = { color: "teal", fontWeight: 700 };

const Badge = memo(function Badge({ style }) {
  const renders = useRenderCount();
  return (
    <div className="box child">
      <span style={style}>Badge</span> <span className="badge">{renders}</span>
    </div>
  );
});

const Filters = memo(function Filters({ options }) {
  const renders = useRenderCount();
  return (
    <div className="box child">
      Filters: sort by <strong>{options.sortBy}</strong> ({options.dir}){" "}
      <span className="badge">{renders}</span>
    </div>
  );
});

const SaveButton = memo(function SaveButton({ onSave }) {
  const renders = useRenderCount();
  return (
    <div className="box child">
      <button onClick={onSave}>Save</button> <span className="badge">{renders}</span>
    </div>
  );
});

export default function App() {
  const [tick, setTick] = useState(0); // unrelated state, only used to re-render the parent
  const [sortBy, setSortBy] = useState("name");
  const [dir, setDir] = useState("asc");
  const [saved, setSaved] = useState(0);

  // STEP 2: an object built from state. useMemo gives back the SAME object until
  // sortBy or dir change. Analogy: keep the same photocopy until the text changes.
  // COMMON MISTAKE: an empty [] here would freeze the filters on their first value.
  const options = useMemo(() => ({ sortBy, dir }), [sortBy, dir]);

  // STEP 3: a function. The functional update (n => n + 1) means we never read
  // `saved`, so the dependency array is empty and the function never changes.
  // COMMON MISTAKE: useCallback(() => setSaved(saved + 1), [saved]) would create a
  // new function after every save and bring the problem back.
  const handleSave = useCallback(() => {
    setSaved((n) => n + 1);
    console.log("1. saved");
  }, []);

  return (
    <main className="card">
      <h1>Stable props</h1>

      <div className="row">
        <button onClick={() => setTick((t) => t + 1)}>Re-render parent ({tick})</button>
        <label>
          Sort by{" "}
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="name">name</option>
            <option value="price">price</option>
          </select>
        </label>
        <label>
          Direction{" "}
          <select value={dir} onChange={(e) => setDir(e.target.value)}>
            <option value="asc">asc</option>
            <option value="desc">desc</option>
          </select>
        </label>
      </div>
      <p className="muted">Saved: {saved}</p>

      {/* INTERVIEW TIP: all three props are now stable references, so memo can skip them. */}
      <Badge style={BADGE_STYLE} />
      <Filters options={options} />
      <SaveButton onSave={handleSave} />
    </main>
  );
}
