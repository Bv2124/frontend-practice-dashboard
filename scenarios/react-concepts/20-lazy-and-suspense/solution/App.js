/**
 * WHAT:  Load a heavy component on demand with React.lazy + Suspense, with an error
 *        boundary for failed downloads and a hover preload.
 * WHY:   Code splitting is a standard performance topic. Interviewers want to hear
 *        where you split, how loading and failure are shown, and the gotchas.
 * HOW:
 *   1. lazy(() => import("./Heavy")) creates a component whose code loads on first render.
 *   2. <Suspense fallback> shows a placeholder while the module is pending.
 *   3. <ErrorBoundary> catches a rejected import and offers Retry.
 *   4. Calling the same import() early (hover) warms the module cache.
 * EDGE CASES: rejected lazy stays rejected (create a new lazy to retry),
 *             lazy inside a component remounts every render, missing default export.
 */
import { lazy, Suspense, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import "./styles.css";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Simulates a failed chunk download when the checkbox is ticked.
const flags = { broken: false };

// Pretend network: first call waits 1.2 s, later calls reuse the same promise.
// A real bundler does the same: the second import() of a module is instant.
let heavyPromise = null;
function loadHeavy() {
  if (flags.broken) return Promise.reject(new Error("chunk failed"));
  console.log("1. requesting Heavy chunk");
  heavyPromise ??= delay(1200).then(() => import("./Heavy"));
  return heavyPromise;
}

// STEP 1: lazy at MODULE level. Analogy: ordering dessert only when the table asks.
// COMMON MISTAKE: calling lazy() inside App creates a brand new component type on
// every render, so React unmounts and remounts it and loses its state.
let Heavy = lazy(loadHeavy);

// STEP 2: a rejected lazy component stays rejected forever (React caches the result).
// To retry we swap in a NEW lazy component, then let the boundary re-render.
function retry(resetErrorBoundary) {
  Heavy = lazy(loadHeavy);
  resetErrorBoundary();
}

// STEP 3: what the user sees when the chunk fails to load.
function ChartError({ resetErrorBoundary }) {
  return (
    <div role="alert" className="error">
      <p>Could not load the chart</p>
      <button onClick={() => retry(resetErrorBoundary)}>Retry</button>
    </div>
  );
}

export default function App() {
  const [show, setShow] = useState(false);
  const [broken, setBroken] = useState(false);
  flags.broken = broken;

  return (
    <main className="card">
      <h1>lazy and Suspense</h1>
      <div className="row">
        {/* STEP 4 (bonus): preload. Start the import before the click.
            INTERVIEW TIP: this is the same idea as route prefetching in frameworks. */}
        <button
          onMouseEnter={() => loadHeavy().catch(() => {})}
          onClick={() => setShow(!show)}
        >
          {show ? "Hide chart" : "Show chart"}
        </button>
        <label>
          <input type="checkbox" checked={broken} onChange={(e) => setBroken(e.target.checked)} /> Break the import
        </label>
      </div>

      {/* STEP 5: boundary OUTSIDE Suspense so it catches the import failure,
          Suspense INSIDE so the fallback shows only while pending. */}
      {show && (
        <ErrorBoundary FallbackComponent={ChartError}>
          <Suspense fallback={<p className="muted">Loading chart...</p>}>
            <Heavy />
          </Suspense>
        </ErrorBoundary>
      )}
    </main>
  );
}
