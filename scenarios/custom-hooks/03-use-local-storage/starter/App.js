import "./styles.css";
import { useLocalStorage } from "./useLocalStorage";

// Demo: two components share the key "theme", and one component owns a note.

function ThemeBadge() {
  const [theme] = useLocalStorage("theme", "light");
  return (
    <section className="card">
      <h2>Header (reuse 1, reads "theme")</h2>
      <span className={theme === "dark" ? "badge off" : "badge"}>Current theme: {theme}</span>
    </section>
  );
}

function ThemeSettings() {
  const [theme, setTheme] = useLocalStorage("theme", "light");
  return (
    <section className="card">
      <h2>Settings (reuse 2, writes "theme")</h2>
      <div className="row">
        <button onClick={() => setTheme("light")} disabled={theme === "light"}>Light</button>
        <button onClick={() => setTheme("dark")} disabled={theme === "dark"}>Dark</button>
      </div>
      <p className="muted">Both components should always show the same theme, even after a reload.</p>
    </section>
  );
}

function Notes() {
  const [note, setNote] = useLocalStorage("note", "");
  const [visits, setVisits] = useLocalStorage("visits", 0);
  return (
    <section className="card">
      <h2>Note and counter (other keys)</h2>
      <input
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Type, then reload the page"
      />
      <div className="row">
        <button onClick={() => setVisits((v) => v + 1)}>Visits: {visits}</button>
        <button onClick={() => setVisits(0)}>Reset</button>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <main>
      <h1>useLocalStorage demo</h1>
      <ThemeBadge />
      <ThemeSettings />
      <Notes />
    </main>
  );
}
