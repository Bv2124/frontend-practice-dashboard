/**
 * WHAT:  A dashboard with two panels that load data and share one <AsyncState> component.
 * WHY:   Shows reuse: the loading / error / empty / success logic is written once.
 * HOW:
 *   1. `useAsync` runs a fake API call and returns { status, data, error, reload }.
 *   2. Each panel passes those values to <AsyncState> and writes only its happy path.
 *   3. The Simulate dropdown flips the fake API mode so you can see every state.
 * EDGE CASES: empty list, error with Retry (retries only that panel), mode change reloads both.
 */
import { useState } from "react";
import AsyncState from "./AsyncState";
import { useAsync } from "./useAsync";
import { apiConfig, fetchMembers, fetchProjects } from "./fakeApi";
import "./styles.css";

export default function App() {
  const [mode, setMode] = useState(apiConfig.mode);
  // STEP 1: one useAsync per panel. Each has its own status, so one failure
  // does not blank the other panel.
  const members = useAsync(fetchMembers);
  const projects = useAsync(fetchProjects);

  // STEP 2: the simulate switch. The fake API reads apiConfig.mode on every call.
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

      {/* STEP 3: each panel hands its request state to <AsyncState>. */}
      {/* INTERVIEW TIP: the parent decides what "empty" means, the component only displays it. */}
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
        <AsyncState
          status={projects.status}
          error={projects.error}
          isEmpty={projects.data?.length === 0}
          onRetry={projects.reload}
          loadingLabel="Loading projects..."
          emptyTitle="No projects yet"
          emptyMessage="Create a project to see it here."
        >
          <ul>
            {projects.data?.map((p) => (
              <li key={p.id}>
                {p.name} <span className="muted">({p.status})</span>
              </li>
            ))}
          </ul>
        </AsyncState>
      </section>
    </main>
  );
}
