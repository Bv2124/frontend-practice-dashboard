import { useEffect, useState } from "react";
import useAsync from "./useAsync";
import { fetchUser, saveProfile } from "./fakeApi";
import "./styles.css";

// REUSE 1: automatic loading. `immediate: false` because we call execute ourselves
// whenever the id (or the failure switch) changes.
function UserCard({ id, shouldFail }) {
  const { execute, status, data, error } = useAsync(
    // inline arrow on purpose: the hook must cope with a new function every render
    (userId, fail) => fetchUser(userId, fail),
    { immediate: false }
  );

  useEffect(() => {
    execute(id, shouldFail);
  }, [id, shouldFail, execute]);

  return (
    <section className="card">
      <h2>User card</h2>
      <p className="muted">status: {status}</p>
      {status === "pending" && <p>Loading...</p>}
      {status === "error" && <p className="bad">{error.message}</p>}
      {data && (
        <p>
          <strong>{data.name}</strong> - {data.role}
        </p>
      )}
    </section>
  );
}

// REUSE 2: manual loading, only when the button is clicked.
function SaveButton({ shouldFail }) {
  const { execute, status, data, error, isLoading } = useAsync(() => saveProfile(shouldFail), {
    immediate: false,
  });

  return (
    <section className="card">
      <h2>Save profile</h2>
      <button onClick={() => execute()} disabled={isLoading}>
        {isLoading ? "Saving..." : "Save"}
      </button>
      {status === "success" && <p className="ok">Saved at {data.savedAt}</p>}
      {status === "error" && <p className="bad">{error.message}</p>}
    </section>
  );
}

export default function App() {
  const [id, setId] = useState(1);
  const [shouldFail, setShouldFail] = useState(false);

  return (
    <main className="app">
      <section className="card">
        <h2>Controls</h2>
        <div className="row">
          {[1, 2, 3].map((n) => (
            <button key={n} onClick={() => setId(n)} disabled={id === n}>
              User {n}
            </button>
          ))}
        </div>
        <label className="row">
          <input type="checkbox" checked={shouldFail} onChange={(e) => setShouldFail(e.target.checked)} />
          Make the server fail
        </label>
        <p className="muted">User 1 is slow (900 ms). Click 1 then 2 quickly to test the race.</p>
      </section>
      <UserCard id={id} shouldFail={shouldFail} />
      <SaveButton shouldFail={shouldFail} />
    </main>
  );
}
