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
    if (!query) {
      setData({ query: "", items: [] });
      return;
    }
    setLoading(true);
    setError(null);

    // BUG: nothing stops an old, slower request from overwriting a newer result.
    // TODO 1: add an `ignore` flag (let ignore = false) checked before every setState.
    // TODO 2: create an AbortController, pass { signal } to searchTerms.
    // TODO 3: return a cleanup function that sets ignore = true and aborts.
    // TODO 4: do not show AbortError as an error message.
    console.log("1. request for:", query);
    searchTerms(query)
      .then((result) => {
        console.log("2. response for:", result.query);
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [query]);

  // Types "react" one letter every 120 ms to reproduce the race reliably.
  function typeFast() {
    timers.current.forEach(clearTimeout);
    setQuery("");
    timers.current = [..."react"].map((_, i) =>
      setTimeout(() => setQuery("react".slice(0, i + 1)), 120 * (i + 1))
    );
  }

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
