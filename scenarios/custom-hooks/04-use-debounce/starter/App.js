import { useEffect, useState } from "react";
import "./styles.css";
import { useDebounce } from "./useDebounce";

const FRUITS = ["apple", "apricot", "banana", "blueberry", "cherry", "grape", "kiwi", "lemon", "mango", "orange", "peach", "pear"];

// Reuse 1: a search box. The "API call" only runs for the debounced text.
function SearchBox() {
  const [text, setText] = useState("");
  const debounced = useDebounce(text, 500);
  const [calls, setCalls] = useState(0);
  const [results, setResults] = useState(FRUITS);

  useEffect(() => {
    // Pretend this is a network request.
    console.log("1. search for:", JSON.stringify(debounced));
    setCalls((c) => c + 1);
    setResults(FRUITS.filter((f) => f.includes(debounced.trim().toLowerCase())));
  }, [debounced]);

  return (
    <section className="card">
      <h2>Search (reuse 1)</h2>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a fruit..." />
      <p className="muted">Raw: "{text}" | Debounced: "{debounced}" | Search calls: {calls}</p>
      <p>{results.join(", ") || "No match"}</p>
    </section>
  );
}

// Reuse 2: autosave. Saves only after 1 second without typing.
function AutoSave() {
  const [draft, setDraft] = useState("");
  const savedDraft = useDebounce(draft, 1000);
  const [saves, setSaves] = useState(0);

  useEffect(() => {
    if (savedDraft === "") return;
    console.log("2. autosave:", savedDraft);
    setSaves((s) => s + 1);
  }, [savedDraft]);

  return (
    <section className="card">
      <h2>Autosave (reuse 2, delay 1000)</h2>
      <textarea rows={3} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Write something..." />
      <p className="muted">Characters: {draft.length} | Saves: {saves}</p>
    </section>
  );
}

export default function App() {
  return (
    <main>
      <h1>useDebounce demo</h1>
      <SearchBox />
      <AutoSave />
    </main>
  );
}
