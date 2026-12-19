import useCopyToClipboard from "./useCopyToClipboard";
import "./styles.css";

// A reusable button. Every CopyButton calls the hook on its own,
// so each one has its own `copied` flag.
function CopyButton({ text, label = "Copy" }) {
  const { copy, copied, error } = useCopyToClipboard({ resetAfter: 2000 });
  return (
    <span>
      <button onClick={() => copy(text)}>{copied ? "Copied!" : label}</button>
      {/* aria-live announces the change to screen readers */}
      <span aria-live="polite" className={error ? "bad" : "ok"}>
        {" "}
        {error ? `Failed: ${error.message}` : ""}
      </span>
    </span>
  );
}

const SNIPPET = "npm install react react-dom";
const INVITE = "https://example.com/invite/9f3k2";

export default function App() {
  return (
    <main className="app">
      <section className="card">
        <h2>Install command</h2>
        <pre className="muted">{SNIPPET}</pre>
        <CopyButton text={SNIPPET} />
      </section>

      <section className="card">
        <h2>Invite link</h2>
        <div className="row">
          <input readOnly value={INVITE} size={32} aria-label="Invite link" />
          <CopyButton text={INVITE} label="Copy link" />
        </div>
        <p className="muted">Clipboard access needs HTTPS or localhost. A fallback covers the rest.</p>
      </section>
    </main>
  );
}
