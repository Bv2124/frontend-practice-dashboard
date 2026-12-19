/**
 * WHAT:  A user list that loads one page at a time from a (fake) paginated API.
 * WHY:   Real lists live on a server. Interviewers check data fetching in effects, race
 *        conditions on fast clicks, loading/error UI and not flashing empty content.
 * HOW:
 *   1. `page` is state. An effect fetches `page` and stores the whole response in `data`.
 *   2. The response carries `totalPages` and `total`, so the client never guesses.
 *   3. While loading, we KEEP the previous rows (faded) instead of clearing them.
 *   4. A cleanup flag ignores outdated responses.
 * EDGE CASES: first load (no data yet), last partial page, fast Next clicks, server error,
 *             retry, unmount during a request.
 */
import { useEffect, useState } from "react";
import { apiConfig, fetchUsers } from "./fakeApi";
import "./styles.css";

const PAGE_SIZE = 8;

export default function App() {
  // STEP 1: state. `data` is the last good response, `page` is what the user asked for.
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null); // { items, total, page, pageSize, totalPages }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [mode, setMode] = useState(apiConfig.mode);

  // STEP 2: fetch whenever the page (or a retry) changes.
  useEffect(() => {
    let ignore = false; // "this run is outdated" flag
    setLoading(true);
    setError("");

    fetchUsers({ page, pageSize: PAGE_SIZE })
      .then((response) => {
        if (ignore) return;
        // COMMON MISTAKE: setData(null) before the request. The list would flash empty.
        setData(response);
        setLoading(false);
      })
      .catch((err) => {
        if (ignore) return;
        setError(err.message);
        setLoading(false);
      });

    // INTERVIEW TIP: click Next three times fast. Without this cleanup, the response for
    // page 2 could arrive after page 4 and overwrite it.
    return () => {
      ignore = true;
    };
  }, [page, reloadKey]);

  function changeMode(event) {
    apiConfig.mode = event.target.value;
    setMode(event.target.value);
  }

  // STEP 3: derived values. Before the first response we know nothing, so be defensive.
  const items = data ? data.items : [];
  const totalPages = data ? data.totalPages : 1;
  const canGoPrev = data !== null && page > 1;
  const canGoNext = data !== null && page < totalPages;

  return (
    <main className="card">
      <h1>Users</h1>

      <div className="sim">
        <label>
          Simulate:{" "}
          <select value={mode} onChange={changeMode}>
            <option value="ok">OK</option>
            <option value="error">Error</option>
          </select>
        </label>
        <button type="button" onClick={() => setReloadKey((k) => k + 1)}>
          Reload
        </button>
      </div>

      {/* STEP 4: error with retry. Retry just re-runs the effect via reloadKey. */}
      {error && (
        <div className="status error" role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => setReloadKey((k) => k + 1)}>
            Retry
          </button>
        </div>
      )}
      {loading && (
        <p className="status" role="status">
          Loading...
        </p>
      )}

      {/* Keep the old rows while loading (faded). Analogy: the old page stays on the table
          until the librarian brings the new one. */}
      <ul className={loading ? "list stale" : "list"} aria-busy={loading}>
        {items.map((user) => (
          <li key={user.id}>
            <span>{user.name}</span>
            <span className="muted">{user.email}</span>
          </li>
        ))}
      </ul>

      {/* STEP 5: controls use the SERVER's numbers. */}
      <div className="pager">
        <button type="button" disabled={!canGoPrev} onClick={() => setPage((p) => p - 1)}>
          Prev
        </button>
        <span className="muted" aria-live="polite">
          Page {page} of {totalPages}
          {data ? ` - ${data.total} users in total` : ""}
        </span>
        <button type="button" disabled={!canGoNext} onClick={() => setPage((p) => p + 1)}>
          Next
        </button>
      </div>
    </main>
  );
}
