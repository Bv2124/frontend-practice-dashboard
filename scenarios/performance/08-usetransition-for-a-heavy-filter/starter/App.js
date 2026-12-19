import { useState } from "react";
import { burn, ITEMS } from "./data";
import "./styles.css";

// One result row. burn(0.4) fakes an expensive render (~0.4 ms each, ~150 ms for 400).
function SlowItem({ name }) {
  burn(0.4);
  return <li>{name}</li>;
}

// TODO: wrap SlowList in React.memo so it only re-renders when `filter` changes.
function SlowList({ filter }) {
  const needle = filter.trim().toLowerCase();
  const matches = ITEMS.filter((item) => item.name.toLowerCase().includes(needle));

  return (
    <>
      <p className="muted">
        Showing {matches.length} of {ITEMS.length} cities
      </p>
      <ul>
        {matches.map((item) => (
          <SlowItem key={item.id} name={item.name} />
        ))}
      </ul>
    </>
  );
}

export default function App() {
  // Right now ONE state drives both the input and the slow list: typing is laggy.
  const [query, setQuery] = useState("");

  // TODO: add a second state `filter` for the list, and get
  // [isPending, startTransition] from useTransition().

  function handleChange(event) {
    // TODO: keep setQuery(value) urgent, and update `filter` inside startTransition.
    setQuery(event.target.value);
  }

  return (
    <main className="card">
      <h1>City search</h1>
      <label>
        Search: <input value={query} onChange={handleChange} placeholder="try: lak, port, ton" />
      </label>

      {/* TODO: show "Updating list..." while isPending is true. */}
      <p className="muted status"></p>

      {/* TODO: add the "pending" class while isPending is true, and pass `filter` below. */}
      <div className="results">
        <SlowList filter={query} />
      </div>
    </main>
  );
}
