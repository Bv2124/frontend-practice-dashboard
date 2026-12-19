/**
 * WHAT:  An effect that survives StrictMode's mount -> unmount -> mount cycle.
 * WHY:   "Why does my effect run twice?" is asked in almost every React interview.
 *        The right answer is about symmetric effects, not about disabling StrictMode.
 * HOW:
 *   1. In development StrictMode runs: setup, cleanup, setup on mount.
 *   2. Our setup opens a connection, our cleanup closes it.
 *   3. After the cycle exactly one connection is open (the header proves it).
 *   4. Hiding the panel runs the cleanup once more: zero connections.
 * EDGE CASES: production runs the effect once. Without cleanup you leak
 *             a connection per mount (here: 2 after load).
 */
import { useEffect, useState, useSyncExternalStore } from "react";
import { getOpenCount, openConnection, subscribeToCount } from "./connection";
import "./styles.css";

// NOTE: this scenario keeps StrictMode on, the sandbox's default index.js wraps <App />
// in <StrictMode>. Open the console panel and look at the order of the logs.
function Dashboard() {
  useEffect(() => {
    // STEP 1: setup. Expected console order on load in development:
    // "1. effect: setup", "2. effect: cleanup", "1. effect: setup".
    console.log("1. effect: setup");
    const connection = openConnection("dashboard");

    // STEP 2: cleanup, the exact opposite of setup. This is what makes the effect
    // "symmetric": setup + cleanup leaves nothing behind.
    // Analogy: a fire drill. React makes you leave and re-enter once on purpose.
    return () => {
      console.log("2. effect: cleanup");
      connection.close();
    };
  }, []);

  // COMMON MISTAKE: silencing the double run with `const ran = useRef(false)`.
  // That hides the missing cleanup and the component still breaks when it is
  // unmounted and remounted for real (navigation, Fast Refresh, Suspense).
  // INTERVIEW TIP: StrictMode only double-invokes in development. Production runs once.

  return (
    <div className="box">
      <h2>Dashboard</h2>
      <p className="muted">Pretend this panel streams live data over a connection.</p>
    </div>
  );
}

export default function App() {
  const [show, setShow] = useState(true);
  const open = useSyncExternalStore(subscribeToCount, getOpenCount);

  return (
    <div className="card">
      <h1>StrictMode double effect</h1>
      <p>
        Open connections: <span className="badge">{open}</span> (expected: 1 while visible, 0 when hidden)
      </p>
      <button onClick={() => setShow((s) => !s)}>{show ? "Hide dashboard" : "Show dashboard"}</button>
      {show && <Dashboard />}
    </div>
  );
}
