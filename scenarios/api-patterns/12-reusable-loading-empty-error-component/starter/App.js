import { useState } from "react";
import AsyncState from "./AsyncState";
import { useAsync } from "./useAsync";
import { apiConfig, fetchMembers, fetchProjects } from "./fakeApi";
import "./styles.css";

export default function App() {
  const [mode, setMode] = useState(apiConfig.mode);
  const members = useAsync(fetchMembers);
  const projects = useAsync(fetchProjects);

  function changeMode(event) {
    apiConfig.mode = event.target.value; // the fake API reads this on every call
    setMode(event.target.value);
    members.reload();
    projects.reload();
  }

  return (
    <main className="page">
      <h1>Team dashboard</h1>
      <label className="sim">
        Simulate:{" "}
        <select value={mode} onChange={changeMode}>
          <option value="ok">OK</option>
          <option value="empty">Empty</option>
          <option value="error">Error</option>
        </select>
      </label>

      <section className="panel" aria-labelledby="members-title">
        <h2 id="members-title">Team members</h2>
        <AsyncState
          status={members.status}
          error={members.error}
          isEmpty={members.data?.length === 0}
          onRetry={members.reload}
          loadingLabel="Loading team members..."
          emptyTitle="No team members yet"
          emptyMessage="Invite someone to get started."
        >
          <ul>
            {members.data?.map((m) => (
              <li key={m.id}>
                {m.name} <span className="muted">({m.role})</span>
              </li>
            ))}
          </ul>
        </AsyncState>
      </section>

      <section className="panel" aria-labelledby="projects-title">
        <h2 id="projects-title">Projects</h2>
        {/* TODO: this panel repeats the if/else by hand. Replace it with <AsyncState> like above. */}
        {projects.status === "loading" && <p>Loading...</p>}
        {projects.status === "error" && <p>{projects.error.message}</p>}
        {projects.status === "success" && (
          <ul>
            {projects.data.map((p) => (
              <li key={p.id}>
                {p.name} <span className="muted">({p.status})</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
