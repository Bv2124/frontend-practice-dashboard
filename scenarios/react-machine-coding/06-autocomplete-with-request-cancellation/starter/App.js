import { useEffect, useState } from "react";
import { apiConfig, searchCities } from "./fakeApi";
import "./styles.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "error" | "success"
  const [error, setError] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const [mode, setMode] = useState(apiConfig.mode);

  // TODO: fetch suggestions when `query` changes (only while `open` and not empty).
  // Hint: create `const controller = new AbortController()`, pass `{ signal: controller.signal }`
  // to searchCities, and call controller.abort() in the cleanup function.
  // Hint: in .catch, ignore err.name === "AbortError" (a cancel is not an error).
  // Right now there is NO cancellation, so type "rea" fast and watch stale results appear.
  useEffect(() => {
    if (!open || !query.trim()) {
      setStatus("idle");
      return;
    }
    setStatus("loading");
    searchCities(query).then((data) => {
      setResults(data);
      setStatus("success");
    });
  }, [query, open]);

  function handleChange(event) {
    setQuery(event.target.value);
    setOpen(true);
    setActiveIndex(-1);
  }

  // TODO: choose(city) should put the city in the input and close the list.
  function choose(city) {}

  // TODO: keyboard support. ArrowDown / ArrowUp move activeIndex (wrap around),
  // Enter chooses the active city, Escape closes the list.
  function handleKeyDown(event) {}

  function changeMode(event) {
    apiConfig.mode = event.target.value;
    setMode(event.target.value);
  }

  const showList = open && query.trim() !== "";

  return (
    <main className="card">
      <h1>City autocomplete</h1>

      <div className="sim">
        <label>
          Simulate:{" "}
          <select value={mode} onChange={changeMode}>
            <option value="ok">OK</option>
            <option value="empty">Empty</option>
            <option value="error">Error</option>
          </select>
        </label>
        <span className="muted">Open the console to see requests.</span>
      </div>

      <div className="combo">
        {/* TODO: add the ARIA combobox attributes (role, aria-expanded, aria-controls,
            aria-activedescendant) once keyboard support works. */}
        <input
          type="text"
          aria-label="City"
          placeholder="Try: r, re, rea"
          value={query}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />

        {showList && (
          <ul className="options">
            {status === "loading" && <li className="note">Loading...</li>}
            {status === "error" && <li className="note error">{error}</li>}
            {status === "success" && results.length === 0 && <li className="note">No matches</li>}
            {results.map((city) => (
              <li key={city} onClick={() => choose(city)}>
                {city}
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
