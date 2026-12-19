import { useState } from "react";
import useOnlineStatus from "./useOnlineStatus";
import "./styles.css";

// REUSE 1: a banner that shows the status.
function StatusBanner() {
  const isOnline = useOnlineStatus();
  return (
    <section className="card">
      <h2>Connection</h2>
      <p className={isOnline ? "big ok" : "big bad"}>{isOnline ? "Online" : "You are offline"}</p>
    </section>
  );
}

// REUSE 2: a button that is disabled while offline. It uses the hook on its own.
function SyncButton() {
  const isOnline = useOnlineStatus();
  const [syncs, setSyncs] = useState(0);
  return (
    <section className="card">
      <h2>Sync</h2>
      <button disabled={!isOnline} onClick={() => setSyncs((n) => n + 1)}>
        {isOnline ? "Sync now" : "Sync (offline)"}
      </button>
      <p className="muted">Synced {syncs} times</p>
    </section>
  );
}

export default function App() {
  // These buttons only dispatch the events. For the real thing, use
  // DevTools, Network tab, throttling "Offline".
  function simulate(type) {
    window.dispatchEvent(new Event(type));
  }

  return (
    <main className="app">
      <StatusBanner />
      <SyncButton />
      <section className="card">
        <h2>Simulate</h2>
        <div className="row">
          <button onClick={() => simulate("offline")}>Simulate offline</button>
          <button onClick={() => simulate("online")}>Simulate online</button>
        </div>
      </section>
    </main>
  );
}
