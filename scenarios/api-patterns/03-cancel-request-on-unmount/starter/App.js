import { useEffect, useState } from "react";
import { fetchProfile, subscribeToLog } from "./fakeApi";
import "./styles.css";

// The request log panel is provided: it shows what the fake network is doing.
function RequestLog() {
  const [snapshot, setSnapshot] = useState({ lines: [], inFlight: 0 });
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
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    // TODO: create an AbortController and pass `{ signal: controller.signal }` to fetchProfile.
    // TODO: return a cleanup function that calls controller.abort().
    // TODO: ignore the AbortError in .catch (an abort is not a real failure).
    // TODO: add a `loading` state and reset it whenever `userId` changes.
    fetchProfile(userId)
      .then((data) => setProfile(data))
      .catch((err) => setError(err.message));
  }, [userId]);

  if (error) return <p className="error">{error}</p>;
  if (!profile) return <p>Loading...</p>;
  return (
    <p>
      <strong>{profile.name}</strong> <span className="muted">({profile.role})</span>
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
        {visible ? <Profile userId={userId} /> : <p className="muted">Profile hidden (unmounted).</p>}
      </section>

      <RequestLog />
    </main>
  );
}
