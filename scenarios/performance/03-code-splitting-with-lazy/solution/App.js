/**
 * WHAT:  A three tab app where the Reports and Settings pages are code split with
 *        React.lazy and only downloaded when needed (or preloaded on hover).
 * WHY:   Code splitting is the first answer to "how do you reduce the initial
 *        bundle?". Interviewers want to hear WHERE you split and what can go wrong.
 * HOW:
 *   1. Replace static imports of heavy pages with lazy(() => import(...)).
 *   2. Declare each lazy component at MODULE level.
 *   3. Wrap the changing area in <Suspense fallback>.
 *   4. Adapt named exports to default exports for lazy.
 *   5. Preload: call the same loader function on hover and focus.
 * EDGE CASES: named exports, failed chunk (needs an error boundary), the fallback
 *             flashing when switching tabs, preloading the same module twice.
 */
import { lazy, Suspense, useState } from "react";
import "./styles.css";

// Demo only: pretend the network takes 600 ms. Real chunks take as long as the
// network takes, so no fake delay is needed in production code.
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// STEP 1: loader functions. Each one returns a promise of the module.
// The bundler turns every import("./X") into its own chunk file.
// The module cache means calling a loader twice downloads the file only once.
const loadReports = () => delay(600).then(() => import("./Reports"));

// STEP 2: Settings has a NAMED export, but lazy() wants { default: Component }.
// COMMON MISTAKE: lazy(() => import("./Settings")) renders nothing useful, because
// there is no default export. Map the named export to `default`.
const loadSettings = () =>
  delay(600)
    .then(() => import("./Settings"))
    .then((module) => ({ default: module.Settings }));

// STEP 3: lazy at MODULE level.
// COMMON MISTAKE: lazy() inside App creates a new component type on every render,
// so React throws away the old one and remounts it (state lost, fallback again).
const Reports = lazy(loadReports);
const Settings = lazy(loadSettings);

// Home is tiny and always needed, so it stays in the main bundle (a normal component).
function Home() {
  return (
    <section>
      <h2>Home</h2>
      <p>Welcome back. This tab is part of the main bundle, so it is instant.</p>
    </section>
  );
}

// Tab definitions: the component to show and an optional preload function.
const TABS = [
  { id: "home", label: "Home", Page: Home },
  { id: "reports", label: "Reports", Page: Reports, preload: loadReports },
  { id: "settings", label: "Settings", Page: Settings, preload: loadSettings },
];

export default function App() {
  const [active, setActive] = useState("home");
  const current = TABS.find((tab) => tab.id === active);
  const Page = current.Page;

  console.log("1. rendering tab:", active);

  return (
    <main className="card">
      <h1>Code splitting</h1>

      <nav className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={tab.id === active ? "active" : ""}
            onClick={() => setActive(tab.id)}
            // STEP 4: preload. Hover or focus starts the download early, so by the
            // time the user clicks, the chunk is usually already in the cache.
            // INTERVIEW TIP: this is "prefetch on intent", a cheap and popular trick.
            onMouseEnter={tab.preload}
            onFocus={tab.preload}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* STEP 5: Suspense close to the lazy part. The tab buttons above stay visible.
          INTERVIEW TIP: for a real app, add an error boundary here for failed chunks. */}
      <Suspense fallback={<div className="skeleton">Loading page...</div>}>
        <Page />
      </Suspense>
    </main>
  );
}
