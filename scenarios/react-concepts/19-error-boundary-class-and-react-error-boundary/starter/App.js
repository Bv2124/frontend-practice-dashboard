import { useState } from "react";
import { ErrorBoundary as LibBoundary, useErrorBoundary } from "react-error-boundary";
import ErrorBoundary from "./ErrorBoundary";
import "./styles.css";

function Profile({ crash }) {
  if (crash) throw new Error("Profile exploded while rendering");
  return <p>Profile: Ada Lovelace</p>;
}

function Stats() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>Stats clicks: {n}</button>;
}

// Widget for the library boundary. Its button throws inside an event handler.
function Loader({ userId }) {
  const { showBoundary } = useErrorBoundary();
  function load() {
    try {
      if (userId === "bad") throw new Error("User bad not found");
    } catch (err) {
      // TODO 5: send this event-handler error to the nearest boundary
      // Hint: showBoundary(err)
    }
  }
  return <button onClick={load}>Load user {userId}</button>;
}

export default function App() {
  const [crash, setCrash] = useState(false);
  const [userId, setUserId] = useState("bad");

  return (
    <main className="card">
      <h1>Error boundaries</h1>

      <h3>Class boundary</h3>
      <div className="row">
        <ErrorBoundary onReset={() => setCrash(false)}>
          <Profile crash={crash} />
        </ErrorBoundary>
        <button onClick={() => setCrash(true)}>Crash</button>
      </div>
      <ErrorBoundary>
        <Stats />
      </ErrorBoundary>

      <h3>react-error-boundary</h3>
      <select value={userId} onChange={(e) => setUserId(e.target.value)}>
        <option value="bad">bad</option>
        <option value="ada">ada</option>
      </select>
      {/* TODO 6: replace this fragment with <LibBoundary FallbackComponent={...}
          onReset={...} resetKeys={[userId]}> around <Loader /> */}
      <>
        <Loader userId={userId} />
      </>
    </main>
  );
}
