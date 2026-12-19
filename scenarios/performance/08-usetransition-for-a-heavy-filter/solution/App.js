/**
 * WHAT:  A search box over 400 slow-to-render rows. The input stays instant because
 *        the list update is a transition (low priority, interruptible).
 * WHY:   Interviewers use this to check you understand concurrent rendering and
 *        urgent vs non-urgent updates, not just "add a debounce".
 * HOW:
 *   1. Two states: `query` for the input (urgent), `filter` for the list (non-urgent).
 *   2. onChange: setQuery(value) right away.
 *   3. Then startTransition(() => setFilter(value)) for the slow part.
 *   4. React.memo on the list so the urgent render does not re-render it.
 *   5. isPending dims the old results while the new ones are being prepared.
 * EDGE CASES: fast typing (stale work is thrown away), empty query, StrictMode,
 *             the transition does not reduce the total work.
 */
import { memo, useState, useTransition } from "react";
import { burn, ITEMS } from "./data";
import "./styles.css";

// One result row. burn(0.4) fakes an expensive render (~0.4 ms each, ~150 ms for 400).
function SlowItem({ name }) {
  burn(0.4);
  return <li>{name}</li>;
}

// STEP 4: memo. Typing changes `query`, which re-renders App. Without memo this list
// would re-render too (it is a child of App) and the input would lag again.
// With memo it only renders when `filter` changes.
const SlowList = memo(function SlowList({ filter }) {
  const needle = filter.trim().toLowerCase();
  const matches = ITEMS.filter((item) => item.name.toLowerCase().includes(needle));
  console.log(`1. SlowList render for "${filter}" (${matches.length} rows)`);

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
});

export default function App() {
  // STEP 1: two pieces of state. Analogy: the waiter takes the order (query) now,
  // the kitchen cooks (filter) when it can.
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");

  // STEP 2: isPending is true from the moment the transition starts until React has
  // finished rendering it.
  const [isPending, startTransition] = useTransition();

  function handleChange(event) {
    const value = event.target.value;

    // URGENT: the input must reflect what the user typed immediately.
    // COMMON MISTAKE: putting this setter inside startTransition makes typing lag.
    setQuery(value);

    // STEP 3: NON-URGENT: the slow list can catch up. React may interrupt and
    // restart this render if the user types another letter.
    startTransition(() => {
      setFilter(value);
    });
  }

  return (
    <main className="card">
      <h1>City search</h1>
      <label>
        Search: <input value={query} onChange={handleChange} placeholder="try: lak, port, ton" />
      </label>

      {/* STEP 5: tell the user the list is catching up, but keep the old content. */}
      <p className="muted status">{isPending ? "Updating list..." : ""}</p>

      {/* INTERVIEW TIP: the old results stay on screen (dimmed). A transition never
          replaces them with an empty state or a spinner. */}
      <div className={isPending ? "results pending" : "results"}>
        <SlowList filter={filter} />
      </div>
    </main>
  );
}
