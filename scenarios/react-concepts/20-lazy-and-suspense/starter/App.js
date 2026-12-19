import { useState } from "react";
// TODO 1: import lazy and Suspense from react, and ErrorBoundary from "react-error-boundary"
import Heavy from "./Heavy"; // TODO 2: remove this static import, it defeats code splitting
import "./styles.css";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Simulates a failed chunk download when the checkbox is ticked.
const flags = { broken: false };

// Pretend network: first call waits 1.2 s, later calls reuse the same promise (module cache).
let heavyPromise = null;
function loadHeavy() {
  if (flags.broken) return Promise.reject(new Error("chunk failed"));
  heavyPromise ??= delay(1200).then(() => import("./Heavy"));
  return heavyPromise;
}

// TODO 3: create the lazy component at MODULE level: lazy(loadHeavy).
// Keep it in a `let` so a Retry can replace it with a fresh lazy(loadHeavy).

export default function App() {
  const [show, setShow] = useState(false);
  const [broken, setBroken] = useState(false);
  flags.broken = broken;

  return (
    <main className="card">
      <h1>lazy and Suspense</h1>
      <div className="row">
        {/* TODO 5 (bonus): preload on hover: onMouseEnter={() => loadHeavy().catch(() => {})} */}
        <button onClick={() => setShow(!show)}>{show ? "Hide chart" : "Show chart"}</button>
        <label>
          <input type="checkbox" checked={broken} onChange={(e) => setBroken(e.target.checked)} /> Break the import
        </label>
      </div>

      {/* TODO 4: wrap in <ErrorBoundary> (fallback with Retry) and <Suspense fallback={<p>Loading chart...</p>}> */}
      {show && <Heavy />}
    </main>
  );
}
