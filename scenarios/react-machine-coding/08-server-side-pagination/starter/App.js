import { useEffect, useState } from "react";
import { apiConfig, fetchUsers } from "./fakeApi";
import "./styles.css";

const PAGE_SIZE = 8;

export default function App() {
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null); // last response: { items, total, page, totalPages }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [mode, setMode] = useState(apiConfig.mode);

  // TODO: fetch the current page whenever `page` or `reloadKey` changes.
  // Set `loading` true before, false after. On success store the response in `data`,
  // on failure store the message in `error`.
  // Hint: use an `ignore` flag + cleanup so a slow old response cannot overwrite a newer one.
  // Hint: do NOT set `data` to null while loading (keep the previous rows visible).
  useEffect(() => {
    fetchUsers({ page, pageSize: PAGE_SIZE }).then((response) => {
      setData(response);
      setLoading(false);
    });
  }, [page, reloadKey]);

  function changeMode(event) {
    apiConfig.mode = event.target.value;
    setMode(event.target.value);
  }

  const items = data ? data.items : [];
  const totalPages = data ? data.totalPages : 1;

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

      {/* TODO: show the error message with a Retry button when `error` is set. */}
      {loading && <p className="status">Loading...</p>}

      {/* TODO: fade this list (add the "stale" class) while `loading` is true. */}
      <ul className="list">
        {items.map((user) => (
          <li key={user.id}>
            <span>{user.name}</span>
            <span className="muted">{user.email}</span>
          </li>
        ))}
      </ul>

      <div className="pager">
        {/* TODO: Prev disabled on page 1 or without data; Next disabled on the last page. */}
        <button type="button" onClick={() => setPage(page - 1)}>
          Prev
        </button>
        <span className="muted">
          {/* TODO: use the server's total numbers: "Page 1 of 7 - 53 users in total" */}
          Page {page} of {totalPages}
        </span>
        <button type="button" onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </main>
  );
}
