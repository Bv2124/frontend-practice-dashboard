/**
 * WHAT:  Keep the UI responsive with useDeferredValue (slow search list) and
 *        useTransition (slow tab).
 * WHY:   Concurrent React features are a favourite "do you know React 18" question.
 *        Interviewers want to hear priority, interruptibility, memo and debounce contrast.
 * HOW:
 *   1. The input uses normal state (urgent).
 *   2. The list gets a deferred copy of the query and is wrapped in memo.
 *   3. The tab switch runs inside startTransition; isPending drives feedback.
 *   4. React renders the slow work in the background and can interrupt it.
 * EDGE CASES: no memo on the slow child, async code inside startTransition,
 *             wrapping the input's own setState in a transition.
 */
import { useDeferredValue, useState, useTransition } from "react";
import SlowList from "./SlowList";
import "./styles.css";

function Home() {
  return <p>Home: a light page.</p>;
}

function Posts() {
  return <SlowList query="" />;
}

export default function App() {
  // The input value is URGENT state. Never defer or transition it.
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("home");

  // STEP 1 (Part A): a lagging copy of `query`. On each keystroke React first renders
  // with the OLD deferred value (fast), then re-renders in the background with the new one.
  // Analogy: drinks go out now, the slow roast follows when the kitchen is free.
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery;

  // STEP 2 (Part B): useTransition when YOU control the setState call.
  const [isPending, startTransition] = useTransition();

  function selectTab(next) {
    // INTERVIEW TIP: the callback must be synchronous. The setState inside is marked
    // low priority; the old tab stays on screen until the new one is ready.
    startTransition(() => {
      setTab(next);
    });
  }

  return (
    <main className="card">
      <h1>Transitions</h1>

      <h3>A. Search</h3>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type 1, 12, item..." />
      {isStale && <span className="muted"> Updating...</span>}
      {/* The slow child gets the DEFERRED value; dim it while it is catching up. */}
      <div style={{ opacity: isStale ? 0.5 : 1 }}>
        <SlowList query={deferredQuery} />
      </div>

      <h3>B. Tabs</h3>
      <div className="row">
        <button onClick={() => selectTab("home")}>Home</button>
        <button onClick={() => selectTab("posts")}>Posts</button>
        {/* STEP 3: isPending is true while the transition renders in the background. */}
        {isPending && <span className="muted">Loading...</span>}
      </div>
      {tab === "home" ? <Home /> : <Posts />}
    </main>
  );
}
