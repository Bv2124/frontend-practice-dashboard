/**
 * WHAT:  A profile viewer that cancels its in-flight request when the component
 *        unmounts or when the user id changes.
 * WHY:   Interviewers ask about effect cleanup: leaked requests waste bandwidth, update
 *        state of dead components, and let an old response overwrite a newer one.
 * HOW:
 *   1. Create an AbortController inside the effect.
 *   2. Pass controller.signal to the request.
 *   3. Return a cleanup that calls controller.abort().
 *   4. In .catch ignore AbortError (a cancel is expected, not a failure).
 * EDGE CASES: unmount during loading, quick user switching, unknown user (real error),
 *             StrictMode running the effect twice in development (start, abort, start).
 */
import { useEffect, useState } from "react";
import { fetchProfile, subscribeToLog } from "./fakeApi";
import "./styles.css";

// The request log panel shows what the fake network is doing.
function RequestLog() {
  const [snapshot, setSnapshot] = useState({ lines: [], inFlight: 0 });
  // subscribeToLog returns an unsubscribe function, which is a perfect effect cleanup.
  useEffect(() => subscribeToLog(setSnapshot), []);
  return (
    <section className="panel" aria-label="Request log">
      <strong>Requests in flight: {snapshot.inFlight}</strong>
      <ul className="log">
        {snapshot.lines.map((line, index) => (
          <li key={index}>{line}</li>
        ))}
      </ul>
    </section>
  );
}

function Profile({ userId }) {
  // One state object keeps status, data and error consistent with each other.
  const [state, setState] = useState({ status: "loading", profile: null, error: "" });

  useEffect(() => {
    // STEP 1: one controller per effect run.
    // Analogy: a cancel button for this one phone order.
    const controller = new AbortController();

    // Reset to "loading" when the user changes, otherwise the old profile stays visible.
    setState({ status: "loading", profile: null, error: "" });

    // STEP 2: hand the signal to the request so it can really stop.
    fetchProfile(userId, { signal: controller.signal })
      .then((profile) => {
        setState({ status: "success", profile, error: "" });
      })
      .catch((err) => {
        // STEP 3: an abort is not an error the user should see.
        // COMMON MISTAKE: showing "The request was aborted" after every quick switch.
        if (err.name === "AbortError") return;
        setState({ status: "error", profile: null, error: err.message });
      });

    // STEP 4: cleanup runs on unmount AND before the effect re-runs for a new userId.
    // INTERVIEW TIP: StrictMode runs effect, cleanup, effect on mount in development.
    // You will see "started, aborted, started" in the log. That is the proof your cleanup works.
    return () => controller.abort();
  }, [userId]);

  if (state.status === "loading") return <p role="status">Loading...</p>;
  if (state.status === "error") return <p role="alert" className="error">{state.error}</p>;
  return (
    <p>
      <strong>{state.profile.name}</strong> <span className="muted">({state.profile.role})</span>
    </p>
  );
}

export default function App() {
  const [userId, setUserId] = useState(1);
  const [visible, setVisible] = useState(true);

  return (
    <main className="card">
      <h1>Profile viewer</h1>
      <p className="muted">
        Switch users quickly, or hide the profile while it loads. Watch "Requests in flight" below.
      </p>

      <div className="row" role="group" aria-label="Choose a user">
        {[1, 2, 3, 404].map((id) => (
          <button key={id} aria-pressed={userId === id} onClick={() => setUserId(id)}>
            {id === 404 ? "Unknown user" : `User ${id}`}
          </button>
        ))}
      </div>

      <label className="row">
        <input type="checkbox" checked={visible} onChange={(e) => setVisible(e.target.checked)} />
        Show profile
      </label>

      <section className="panel" aria-label="Profile">
        {/* Unchecking unmounts <Profile>. Its cleanup aborts the request. */}
        {visible ? <Profile userId={userId} /> : <p className="muted">Profile hidden (unmounted).</p>}
      </section>

      <RequestLog />
    </main>
  );
}
