import { useState } from "react";
import { ErrorBoundary as LibBoundary, useErrorBoundary } from "react-error-boundary";
import ErrorBoundary from "./ErrorBoundary";
import "./styles.css";

// This component throws DURING RENDER when crash is true: boundaries catch this.
function Profile({ crash }) {
  if (crash) throw new Error("Profile exploded while rendering");
  return <p>Profile: Ada Lovelace</p>;
}

// A healthy widget in its own boundary: it must survive Profile's crash.
function Stats() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>Stats clicks: {n}</button>;
}

// STEP 5: fallback for the library boundary. It receives the error and a reset function.
function Fallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert" className="error">
      <p>Library fallback: {error.message}</p>
      <button onClick={resetErrorBoundary}>Reset</button>
    </div>
  );
}

// An error thrown in an event handler is NOT caught by boundaries (it is not render time).
function Loader({ userId }) {
  const { showBoundary } = useErrorBoundary();
  function load() {
    try {
      if (userId === "bad") throw new Error("User bad not found");
    } catch (err) {
      // INTERVIEW TIP: showBoundary re-throws the error during render, where the
      // boundary can see it. Use it for async and event handler errors.
      showBoundary(err);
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
        {/* STEP 6: one boundary per widget keeps failures local. */}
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
      {/* STEP 7: resetKeys resets the boundary automatically when userId changes. */}
      <LibBoundary
        FallbackComponent={Fallback}
        resetKeys={[userId]}
        onReset={() => console.log("4. library boundary reset")}
        onError={(error) => console.log("3. library caught:", error.message)}
      >
        <Loader userId={userId} />
      </LibBoundary>
    </main>
  );
}
