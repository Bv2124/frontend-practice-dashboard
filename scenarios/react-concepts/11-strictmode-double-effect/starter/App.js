import { useEffect, useState, useSyncExternalStore } from "react";
import { getOpenCount, openConnection, subscribeToCount } from "./connection";
import "./styles.css";

// StrictMode is ON (see the default index.js). Look at the console on load.
function Dashboard() {
  useEffect(() => {
    console.log("1. effect: setup");
    openConnection("dashboard");

    // TODO: return a cleanup that closes the connection, so that
    // setup -> cleanup -> setup (StrictMode) leaves exactly ONE connection open.
    // Do not use a "did it already run" ref to skip the second run.
  }, []);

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
