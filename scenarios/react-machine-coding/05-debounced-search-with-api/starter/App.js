import { useEffect, useState } from "react";
import { apiConfig, searchLanguages } from "./fakeApi";
import "./styles.css";

// TODO: make this a real debounce. It should return `value` only after it has stopped
// changing for `delay` ms.
// Hint: keep a `debounced` state, start a setTimeout in useEffect that copies `value`
// into it, and return a cleanup function that calls clearTimeout.
function useDebounce(value, delay) {
  return value; // right now there is NO delay, so every keystroke calls the API
}

export default function App() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 400);

  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "error" | "success"
  const [error, setError] = useState("");
  const [requests, setRequests] = useState(0);
  const [mode, setMode] = useState(apiConfig.mode);

  // TODO: search when `debouncedQuery` changes.
  //  - empty (after trim): go back to "idle", clear results, do NOT call the API
  //  - otherwise: setStatus("loading"), call searchLanguages, count the request,
  //    then set results + "success", or the error message + "error"
  //  - use an `ignore` flag and a cleanup so an old response cannot win
  useEffect(() => {
    if (!debouncedQuery.trim()) return;
    setRequests((n) => n + 1);
    searchLanguages(debouncedQuery).then(setResults);
  }, [debouncedQuery]);

  function changeMode(event) {
    apiConfig.mode = event.target.value;
    setMode(event.target.value);
  }

  return (
    <main className="card">
      <h1>Search languages</h1>

      <div className="sim">
        <label>
          Simulate:{" "}
          <select value={mode} onChange={changeMode}>
            <option value="ok">OK</option>
            <option value="empty">Empty</option>
            <option value="error">Error</option>
          </select>
        </label>
      </div>

      <input
        className="search"
        type="search"
        aria-label="Search languages"
        placeholder="Try: java, py, rust"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="stats muted">
        <span>API requests: {requests}</span>
      </div>

      {/* TODO: render the idle hint, "Searching...", the error, the empty message and the list. */}
      {status === "loading" && <p className="status">Searching...</p>}
      {error && <p className="error">{error}</p>}
      <ul>
        {results.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </main>
  );
}
