import { memo, useRef, useState } from "react";
import "./styles.css";

// Demo only: counts renders by mutating a ref while rendering.
function useRenderCount() {
  const renders = useRef(0);
  renders.current += 1;
  return renders.current;
}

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
  const [tick, setTick] = useState(0);
  const [sortBy, setSortBy] = useState("name");
  const [dir, setDir] = useState("asc");
  const [saved, setSaved] = useState(0);

  // TODO: Badge's style never changes. Hoist it to a module level constant.
  // TODO: Filters' options depend on sortBy and dir. Build it with useMemo.
  // TODO: SaveButton's onSave should be a useCallback with a functional update (n => n + 1).
  // Right now all three are created fresh on every render, so memo never helps.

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

      <Badge style={{ color: "teal", fontWeight: 700 }} />
      <Filters options={{ sortBy, dir }} />
      <SaveButton onSave={() => setSaved(saved + 1)} />
    </main>
  );
}
