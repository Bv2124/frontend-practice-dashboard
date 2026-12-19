import { useEffect, useState } from "react";
import { searchFruits, subscribeToLog } from "./fakeApi";
import "./styles.css";

// The request log panel is provided: it shows requests starting, answering and aborting.
function RequestLog() {
  const [lines, setLines] = useState([]);
  useEffect(() => subscribeToLog(setLines), []);
  return (
    <section className="panel" aria-label="Request log">
      <strong>Request log</strong>
      <ul className="log">
        {lines.map((line, index) => (
          <li key={index}>{line}</li>
        ))}
      </ul>
    </section>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  useEffect(() => {
    if (query.trim() === "") {
      setResults([]);
      setStatus("idle");
      return;
    }

    // BUG: nothing protects us from out-of-order responses.
    // Type "app" fast: "a" (slow) answers LAST and overwrites the results of "app".
    // TODO: create an AbortController and pass its signal to searchFruits.
    // TODO: return a cleanup that aborts the old request (and ignores a late answer).
    // TODO: do not treat an AbortError as a real error.
    setStatus("loading");
    searchFruits(query)
      .then((list) => {
        setResults(list);
        setStatus("success");
      })
      .catch((err) => {
        setStatus("error");
      });
  }, [query]);

  // Simulates a fast typist: "a", "ap", "app" with 100 ms between key presses.
  function typeFast() {
    setQuery("");
    ["a", "ap", "app"].forEach((text, index) => {
      setTimeout(() => setQuery(text), 100 * (index + 1));
    });
  }

  return (
    <main className="card">
      <h1>Fruit search</h1>
      <p className="muted">Type "app" quickly, or press the button, then compare the box with the list.</p>

      <label>
        <span className="sr-only">Search fruit</span>
        <input
          type="search"
          value={query}
          placeholder="Search fruit..."
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <div className="row">
        <button onClick={typeFast}>Simulate fast typing "app"</button>
      </div>

      <section className="panel" aria-label="Results">
        <strong>
          Showing results for the box content: "{query}" ({status})
        </strong>
        {status === "loading" && <p role="status">Searching...</p>}
        {status === "error" && <p role="alert" className="error">Something went wrong.</p>}
        {status === "success" && results.length === 0 && <p className="muted">No fruit found.</p>}
        <ul className="plain">
          {results.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>

      <RequestLog />
    </main>
  );
}
