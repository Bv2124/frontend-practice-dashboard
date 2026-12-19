/**
 * WHAT:  A city autocomplete that cancels outdated requests and supports the keyboard.
 * WHY:   Interviewers love it: it combines async races, effect cleanup, AbortController,
 *        controlled inputs, keyboard handling and ARIA in one small component.
 * HOW:
 *   1. `query` and `open` live in state. Typing opens the list.
 *   2. An effect searches. Each run creates an AbortController; the cleanup aborts it.
 *   3. AbortError is expected, so the catch ignores it.
 *   4. `activeIndex` drives keyboard selection and aria-activedescendant.
 * EDGE CASES: empty input, cancelled request, API error, no matches, picking a suggestion
 *             must not trigger a new search, unmount during a request.
 */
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

  // STEP 1: search with cancellation.
  // Analogy: you change your coffee order, the barista throws away the first cup.
  useEffect(() => {
    // Nothing to search, or the list is closed (for example after picking a city).
    if (!open || !query.trim()) {
      setStatus("idle");
      setResults([]);
      return;
    }

    // Every effect run owns exactly one controller.
    const controller = new AbortController();
    setStatus("loading");

    searchCities(query.trim(), { signal: controller.signal })
      .then((data) => {
        setResults(data);
        setStatus("success");
        setActiveIndex(-1);
      })
      .catch((err) => {
        // COMMON MISTAKE: showing "error" for a cancelled request. Abort is intentional.
        if (err.name === "AbortError") return;
        setError(err.message);
        setStatus("error");
      });

    // STEP 2: cleanup. Runs before the next effect and on unmount, so at most one request
    // is alive. INTERVIEW TIP: an ignore flag drops the RESULT, abort() stops the REQUEST.
    return () => controller.abort();
  }, [query, open]);

  // STEP 3: handlers.
  function handleChange(event) {
    setQuery(event.target.value);
    setOpen(true);
    setActiveIndex(-1);
  }

  function choose(city) {
    setQuery(city);
    setOpen(false); // closing also stops the effect from searching for the chosen text
    setActiveIndex(-1);
  }

  // STEP 4: keyboard. Focus stays in the input; we only move the "active" option.
  function handleKeyDown(event) {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (results.length === 0 || !open) return;

    if (event.key === "ArrowDown") {
      event.preventDefault(); // stop the caret from jumping to the end of the input
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((i) => (i <= 0 ? results.length - 1 : i - 1));
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      choose(results[activeIndex]);
    }
  }

  function changeMode(event) {
    apiConfig.mode = event.target.value;
    setMode(event.target.value);
  }

  const showList = open && query.trim() !== "";
  const activeId = activeIndex >= 0 ? `city-option-${activeIndex}` : undefined;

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
        {/* STEP 5: ARIA combobox. Screen readers hear the active option via
            aria-activedescendant while the real focus stays in the input. */}
        <input
          type="text"
          role="combobox"
          aria-label="City"
          aria-autocomplete="list"
          aria-expanded={showList}
          aria-controls="city-listbox"
          aria-activedescendant={activeId}
          placeholder="Try: r, re, rea"
          value={query}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />

        {showList && (
          <ul className="options" id="city-listbox" role="listbox" aria-label="Cities">
            {status === "loading" && (
              <li className="note" role="presentation">
                Loading...
              </li>
            )}
            {status === "error" && (
              <li className="note error" role="presentation">
                {error}
              </li>
            )}
            {status === "success" && results.length === 0 && (
              <li className="note" role="presentation">
                No matches
              </li>
            )}
            {status === "success" &&
              results.map((city, index) => (
                <li
                  key={city}
                  id={`city-option-${index}`}
                  role="option"
                  aria-selected={index === activeIndex}
                  // onMouseDown keeps focus in the input; onClick would fire after blur.
                  onMouseDown={(e) => {
                    e.preventDefault();
                    choose(city);
                  }}
                >
                  {city}
                </li>
              ))}
          </ul>
        )}
      </div>
    </main>
  );
}
