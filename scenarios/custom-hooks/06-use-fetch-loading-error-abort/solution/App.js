import { useState } from "react";
import "./styles.css";
import { apiSettings } from "./fakeApi";
import { useFetch } from "./useFetch";

// A small shared view for the three states. Both components below reuse it.
function Status({ loading, error, children }) {
  if (loading) return <p className="muted">Loading...</p>;
  if (error) return <p className="error">Error: {error.message}</p>;
  return children;
}

// Reuse 1: a list.
function UserList() {
  const { data, loading, error, refetch } = useFetch("/api/users");
  return (
    <section className="card">
      <h2>User list (reuse 1)</h2>
      <Status loading={loading} error={error}>
        <ul>{data && data.map((u) => <li key={u.id}>{u.name}</li>)}</ul>
      </Status>
      <button onClick={refetch}>Refetch list</button>
    </section>
  );
}

// Reuse 2: a profile whose url changes. Switching quickly aborts the old request.
function UserProfile() {
  const [id, setId] = useState(1);
  const { data, loading, error, refetch } = useFetch(`/api/users/${id}`);
  return (
    <section className="card">
      <h2>User profile (reuse 2)</h2>
      <div className="row">
        {[1, 2, 3, 4].map((n) => (
          <button key={n} onClick={() => setId(n)} disabled={n === id}>User {n}</button>
        ))}
      </div>
      <Status loading={loading} error={error}>
        {data && <p><b>{data.name}</b> ({data.role})</p>}
      </Status>
      <button onClick={refetch}>Refetch profile</button>
      <p className="muted">User 4 does not exist, so the fake API answers 404.</p>
    </section>
  );
}

export default function App() {
  const [showProfile, setShowProfile] = useState(true);
  return (
    <main>
      <h1>useFetch demo</h1>
      <section className="card">
        <label>
          <input type="checkbox" onChange={(e) => { apiSettings.fail = e.target.checked; }} />{" "}
          Simulate server error (then press a Refetch button)
        </label>
        <div className="row">
          <button onClick={() => setShowProfile((s) => !s)}>
            {showProfile ? "Unmount profile (aborts a pending request)" : "Mount profile"}
          </button>
        </div>
      </section>
      <UserList />
      {showProfile && <UserProfile />}
    </main>
  );
}
