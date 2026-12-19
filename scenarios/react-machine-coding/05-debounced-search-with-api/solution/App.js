/**
 * WHAT:  A search box that calls an API only after the user pauses typing (debounce).
 * WHY:   Search-as-you-type is everywhere. Interviewers check that you avoid one request per
 *        keystroke, handle async races, and write a reusable hook with effect cleanup.
 * HOW:
 *   1. `query` updates instantly (so typing feels fast).
 *   2. `useDebounce` copies it into `debouncedQuery` only after 400 ms of silence.
 *   3. An effect watches `debouncedQuery` and calls the API.
 *   4. Cleanups (clearTimeout, ignore flag) stop timers and stale responses.
 * EDGE CASES: empty input, spaces only, API error, no results, out of order responses.
 */
import { useEffect, useState } from "react";
import { apiConfig, searchLanguages } from "./fakeApi";
import "./styles.css";

// STEP 1: the debounce hook.
// Analogy: an elevator door. Every new person restarts the "wait before closing" timer.
function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    // INTERVIEW TIP: this cleanup IS the debounce. A new keystroke re-runs the effect,
    // which first cancels the previous timer.
    // COMMON MISTAKE: forgetting clearTimeout. You would only delay, not debounce.
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}

export default function App() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 400);

  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "error" | "success"
  const [error, setError] = useState("");
  const [requests, setRequests] = useState(0);
  const [mode, setMode] = useState(apiConfig.mode);

  // STEP 2: search when the DEBOUNCED value changes (not on every keystroke).
  useEffect(() => {
    const trimmed = debouncedQuery.trim();

    // STEP 3: nothing to search for. Reset and skip the API call.
    if (!trimmed) {
      setStatus("idle");
      setResults([]);
      return;
    }

    // STEP 4: fire the request, guarded against out of order responses.
    // COMMON MISTAKE: no guard. A slow answer for "r" could arrive after the answer for
    // "ru" and overwrite it with stale data.
    let ignore = false;
    setStatus("loading");
    setRequests((n) => n + 1);

    searchLanguages(trimmed)
      .then((data) => {
        if (ignore) return;
        setResults(data);
        setStatus("success");
      })
      .catch((err) => {
        if (ignore) return;
        setError(err.message);
        setStatus("error");
      });

    return () => {
      ignore = true;
    };
  }, [debouncedQuery]);

  function changeMode(event) {
    apiConfig.mode = event.target.value;
    setMode(event.target.value);
  }

  // STEP 5: one branch per status.
  let content;
  if (status === "idle") {
    content = <p className="status">Type to search languages</p>;
  } else if (status === "loading") {
    content = (
      <p className="status" role="status">
        Searching...
      </p>
    );
  } else if (status === "error") {
    content = (
      <p className="status error" role="alert">
        {error}
      </p>
    );
  } else if (results.length === 0) {
    content = <p className="status">No results for "{debouncedQuery.trim()}"</p>;
  } else {
    content = (
      <ul>
        {results.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    );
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

      {/* The input is bound to `query`, so it never lags behind the keyboard. */}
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

      {content}
    </main>
  );
}
