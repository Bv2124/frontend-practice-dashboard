import { useState } from "react";
import "./styles.css";

// TODO: make this a real hook. It should return { status, copy }.
// - status: "idle" | "copied" | "failed"
// - copy(text): try navigator.clipboard.writeText inside try/catch.
//   Hint: navigator.clipboard can be undefined, so the catch handles that too.
// - after resetMs go back to "idle" with setTimeout. Keep the timer id in a useRef,
//   clear it before starting a new one, and clear it in a useEffect cleanup.
function useCopyToClipboard(resetMs = 2000) {
  const [status] = useState("idle");
  async function copy(text) {}
  return { status, copy };
}

function CopyButton({ text, label = "Copy" }) {
  const { status, copy } = useCopyToClipboard();

  // TODO: label by status: idle -> label, copied -> "Copied!", failed -> "Copy failed".
  // TODO: add an aria-live="polite" message ("Copied to clipboard" / "Copy failed").
  return (
    <button type="button" className={`copy ${status}`} onClick={() => copy(text)} disabled={!text}>
      {label}
    </button>
  );
}

export default function App() {
  const [value, setValue] = useState("");

  return (
    <main className="card">
      <h1>Copy to clipboard</h1>

      <section>
        <h2>Install command</h2>
        <div className="snippet">
          <code>npm install react</code>
          <CopyButton text="npm install react" />
        </div>
      </section>

      <section>
        <h2>Copy your own text</h2>
        <div className="field">
          <input
            aria-label="Text to copy"
            placeholder="Type something"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <CopyButton text={value} />
        </div>
      </section>
    </main>
  );
}
