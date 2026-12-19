/**
 * WHAT:  A search page instrumented with React's <Profiler>, a report table that
 *        summarises the measurements, and two fixes (memo + useMemo) found with it.
 * WHY:   "How would you find and prove a performance problem?" Interviewers want
 *        "measure, fix one thing, measure again", not guessing.
 * HOW:
 *   1. Wrap Sidebar and Results in <Profiler id onRender>.
 *   2. onRender pushes { id, phase, actualDuration } into a ref array (no setState).
 *   3. "Show report" aggregates the records per id into a table.
 *   4. Fix 1: React.memo on Sidebar (it ignores the search text).
 *   5. Fix 2: useMemo around expensiveStats (also independent of the search text).
 * EDGE CASES: the Profiler is dev only, StrictMode double renders, one noisy
 *             sample is not proof, setState in onRender can loop forever.
 */
import { memo, Profiler, useCallback, useMemo, useRef, useState } from "react";
import { burn, expensiveStats, PRODUCTS } from "./data";
import "./styles.css";

// STEP 4: memo. Sidebar has no props, so memo makes it skip every parent re-render.
// Before: ~25 ms on every keystroke. After: ~0 ms.
const Sidebar = memo(function Sidebar() {
  burn(25); // pretend this is an expensive tree
  return (
    <aside className="box child">
      <strong>Sidebar</strong>
      <p className="muted">Static navigation. Does not depend on the search text.</p>
    </aside>
  );
});

function Results({ query }) {
  // STEP 5: this value only depends on PRODUCTS, which never changes, so compute it
  // once. useMemo remembers the result between renders.
  // COMMON MISTAKE: calling expensiveStats(PRODUCTS) directly in the body repeats the
  // 12 ms of work on every keystroke.
  const stats = useMemo(() => expensiveStats(PRODUCTS), []);

  // The filtering really depends on `query`, so it legitimately runs per keystroke.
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

// Turn raw records into one summary row per component id.
function summarise(records) {
  const byId = {};
  for (const record of records) {
    (byId[record.id] ??= []).push(record.actualDuration);
  }
  return Object.entries(byId).map(([id, durations]) => {
    const sum = durations.reduce((a, b) => a + b, 0);
    return {
      id,
      commits: durations.length,
      last: durations[durations.length - 1],
      avg: sum / durations.length,
      max: Math.max(...durations),
    };
  });
}

export default function App() {
  const [query, setQuery] = useState("");
  const [report, setReport] = useState([]);

  // STEP 1: the records live in a ref. Writing to a ref does not re-render, which
  // is exactly what we want inside onRender.
  // COMMON MISTAKE: setState inside onRender re-renders the profiled tree, which
  // calls onRender again: an infinite loop.
  const records = useRef([]);

  // STEP 2: onRender is called after each commit of the wrapped subtree.
  // useCallback keeps it stable so the Profiler props do not change for no reason.
  const onRender = useCallback((id, phase, actualDuration) => {
    records.current.push({ id, phase, actualDuration });
    console.log(`1. ${id} ${phase} ${actualDuration.toFixed(1)}ms`);
  }, []);

  // STEP 3: build the report only when asked.
  const showReport = () => setReport(summarise(records.current));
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

      {/* INTERVIEW TIP: one Profiler per area you care about, each with its own id. */}
      <Profiler id="Sidebar" onRender={onRender}>
        <Sidebar />
      </Profiler>
      <Profiler id="Results" onRender={onRender}>
        <Results query={query} />
      </Profiler>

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
