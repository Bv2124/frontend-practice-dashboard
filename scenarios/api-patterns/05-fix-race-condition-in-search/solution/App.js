/**
 * WHAT:  A fruit search box that always shows the results of the LATEST query,
 *        even when the network answers out of order.
 * WHY:   "Race condition in search" is a classic interview bug. Slow responses for old
 *        queries overwrite the fresh results, so the list does not match the input.
 * HOW:
 *   1. The effect runs again for every new query.
 *   2. Each run owns an AbortController and passes its signal to the request.
 *   3. The cleanup aborts the previous request before the next one starts.
 *   4. An `ignore` flag is a second safety net for APIs that cannot be aborted.
 * EDGE CASES: empty query (clear and stop), AbortError (not a real error), real error,
 *             unmount while loading, StrictMode running the effect twice in development.
 */
import { useEffect, useState } from "react";
import { searchFruits, subscribeToLog } from "./fakeApi";
import "./styles.css";

// The request log panel shows requests starting, answering and aborting.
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
    // STEP 1: an empty box needs no request. Clear the screen and stop.
    if (query.trim() === "") {
      setResults([]);
      setStatus("idle");
      return;
    }

    // STEP 2: every effect run gets its OWN controller and its OWN `ignore` flag.
    // Analogy: each order gets a ticket number, and you only serve the newest ticket.
    const controller = new AbortController();
    let ignore = false;

    setStatus("loading");

    // STEP 3: pass the signal so the old request really stops.
    searchFruits(query, { signal: controller.signal })
      .then((list) => {
        // INTERVIEW TIP: the flag protects us even if the API ignores AbortSignal.
        if (ignore) return;
        setResults(list);
        setStatus("success");
      })
      .catch((err) => {
        // COMMON MISTAKE: showing an error for a request WE cancelled on purpose.
        if (err.name === "AbortError" || ignore) return;
        setStatus("error");
      });

    // STEP 4: the cleanup runs before the next effect run and on unmount.
    // This is the line that fixes the race: the old request can never write again.
    return () => {
      ignore = true;
      controller.abort();
    };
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
