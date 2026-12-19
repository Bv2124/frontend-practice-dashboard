/**
 * WHAT:  A search box whose effect fetches on every query change, protected against
 *        out-of-order responses (race condition).
 * WHY:   Race conditions in useEffect are a top React interview question. It tests
 *        closures, effect cleanup and cancellation.
 * HOW:
 *   1. Each effect run creates its own `ignore` flag and AbortController.
 *   2. The cleanup runs BEFORE the next run: it flips the flag and aborts the request.
 *   3. Every setState after the await checks `ignore` first.
 *   4. AbortError is expected, so it is not shown as an error.
 * EDGE CASES: empty query, fast typing, unmount mid request, StrictMode double effect,
 *             real failures (shown), aborted requests (silent).
 */
import { useEffect, useRef, useState } from "react";
import { searchTerms } from "./fakeApi";
import "./styles.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [data, setData] = useState({ query: "", items: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const timers = useRef([]);

  useEffect(() => {
    // Empty query: nothing to fetch. (Nothing to clean up either.)
    if (!query) {
      setData({ query: "", items: [] });
      setLoading(false);
      return;
    }

    // STEP 1: variables LOCAL to this effect run. Analogy: each run gets its own
    // numbered order ticket; the cleanup cancels the previous ticket.
    // COMMON MISTAKE: a shared useRef flag cannot tell old runs from new ones.
    let ignore = false;
    const controller = new AbortController();

    setLoading(true);
    setError(null);
    console.log("1. request for:", query);

    // STEP 2: pass the signal so the request can be cancelled.
    searchTerms(query, { signal: controller.signal })
      .then((result) => {
        // STEP 3: only the latest run may touch state.
        if (ignore) return;
        console.log("2. response used for:", result.query);
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        // STEP 4: an abort is expected, not an error.
        if (ignore || err.name === "AbortError") return;
        setError(err.message);
        setLoading(false);
      });

    // STEP 5: cleanup. React runs it before the next effect run and on unmount.
    // INTERVIEW TIP: use both. Abort saves work, the flag guards state if the API
    // cannot be cancelled (a plain promise or a third-party client).
    return () => {
      ignore = true;
      controller.abort();
      console.log("3. cancelled:", query);
    };
  }, [query]);

  // Types "react" one letter every 120 ms to reproduce the race reliably.
  function typeFast() {
    timers.current.forEach(clearTimeout);
    setQuery("");
    timers.current = [..."react"].map((_, i) =>
      setTimeout(() => setQuery("react".slice(0, i + 1)), 120 * (i + 1))
    );
  }

  // Do not leave timers behind when the component unmounts.
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  return (
    <main className="card">
      <h1>Search race</h1>
      <div className="row">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." />
        <button onClick={typeFast}>Type "react" fast</button>
      </div>
      {loading && <p className="muted">Loading...</p>}
      {error && <p className="error">{error}</p>}
      <p>
        Input: <b>{query || "(empty)"}</b>
      </p>
      <p>
        Showing: <b className={data.query && data.query !== query ? "error" : "ok"}>Results for "{data.query}"</b>
      </p>
      <ul>
        {data.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </main>
  );
}
