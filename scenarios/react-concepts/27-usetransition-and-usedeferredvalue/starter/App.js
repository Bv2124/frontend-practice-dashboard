import { useState } from "react";
import SlowList from "./SlowList";
import "./styles.css";

function Home() {
  return <p>Home: a light page.</p>;
}

function Posts() {
  // Reuse the slow list as a "slow tab".
  return <SlowList query="" />;
}

export default function App() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("home");

  // TODO 1 (Part A): const deferredQuery = useDeferredValue(query);
  // TODO 2 (Part B): const [isPending, startTransition] = useTransition();

  return (
    <main className="card">
      <h1>Transitions</h1>

      <h3>A. Search</h3>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type 1, 12, item..." />
      {/* TODO 3: show Updating... when query !== deferredQuery, and pass deferredQuery to the list */}
      <SlowList query={query} />

      <h3>B. Tabs</h3>
      <div className="row">
        {/* TODO 4: update the tab inside startTransition and show Loading... while isPending */}
        <button onClick={() => setTab("home")}>Home</button>
        <button onClick={() => setTab("posts")}>Posts</button>
      </div>
      {tab === "home" ? <Home /> : <Posts />}
    </main>
  );
}
