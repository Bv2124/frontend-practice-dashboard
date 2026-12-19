import { Profiler, useRef, useState } from "react";
import { burn, expensiveStats, PRODUCTS } from "./data";
import "./styles.css";

// TODO (fix 1, AFTER you measure): Sidebar re-renders on every keystroke for no reason.
// Hint: React.memo.
function Sidebar() {
  burn(25); // pretend this is an expensive tree
  return (
    <aside className="box child">
      <strong>Sidebar</strong>
      <p className="muted">Static navigation. Does not depend on the search text.</p>
    </aside>
  );
}

function Results({ query }) {
  // TODO (fix 2, AFTER you measure): this value does not depend on `query`.
  // Hint: useMemo with an empty dependency array.
  const stats = expensiveStats(PRODUCTS);

  const matches = PRODUCTS.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <section className="box">
      <strong>Results</strong>
      <p className="muted">
        Catalogue: {stats.count} products, average price {stats.average}. Matches: {matches.length}
      </p>
      <ul>
        {matches.slice(0, 5).map((p) => (
          <li key={p.id}>
            {p.name} (${p.price})
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [report, setReport] = useState([]);

  // TODO: keep the measurements in a ref (an array of { id, phase, actualDuration }).
  const records = useRef([]);

  // TODO: write onRender(id, phase, actualDuration) that pushes a record into the ref
  // and console.logs it. Do NOT call setState in here (it would loop).

  // TODO: summarise the records per id: commits, last, avg and max actualDuration,
  // then call setReport(rows). Hint: group with an object keyed by id.
  const showReport = () => setReport([]);
  const clear = () => {
    records.current = [];
    setReport([]);
  };

  return (
    <main className="card wide">
      <h1>Profiler measurement</h1>

      <label>
        Search: <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="type here" />
      </label>
      <div className="row">
        <button onClick={showReport}>Show report</button>
        <button onClick={clear}>Clear</button>
      </div>

      {/* TODO: wrap Sidebar and Results in <Profiler id="..." onRender={onRender}>. */}
      <Sidebar />
      <Results query={query} />

      {report.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>id</th>
              <th>commits</th>
              <th>last ms</th>
              <th>avg ms</th>
              <th>max ms</th>
            </tr>
          </thead>
          <tbody>
            {report.map((row) => (
              <tr key={row.id}>
                <td>{row.id}</td>
                <td>{row.commits}</td>
                <td>{row.last.toFixed(1)}</td>
                <td>{row.avg.toFixed(1)}</td>
                <td>{row.max.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
