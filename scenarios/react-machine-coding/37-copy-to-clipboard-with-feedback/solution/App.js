/**
 * WHAT:  A reusable copy-to-clipboard hook and button with "Copied!" / "Copy failed" feedback.
 * WHY:   Tests async error handling, browser API guarding, timer cleanup in a custom hook
 *        and accessible feedback (not just a colour change).
 * HOW:
 *   1. useCopyToClipboard keeps status: "idle" | "copied" | "failed".
 *   2. copy() tries navigator.clipboard.writeText, then a hidden textarea fallback.
 *   3. A reset timer id lives in a ref; it is cleared on every new copy and on unmount.
 *   4. CopyButton shows the label for the status and announces it in an aria-live region.
 * EDGE CASES: clipboard undefined (HTTP page, iframe, jsdom), permission denied,
 *             double click restarts the timer, empty text, unmount while timer pending.
 */
import { useEffect, useRef, useState } from "react";
import "./styles.css";

// Legacy path: works without the Clipboard API. Deprecated but still widely supported.
function legacyCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", ""); // avoids the mobile keyboard popping up
  textarea.style.position = "fixed"; // avoids scrolling the page
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(textarea);
  if (!ok) throw new Error("Copy command was rejected");
}

// STEP 1: the hook. Analogy: a photocopier with a "Done" light that switches itself off.
function useCopyToClipboard(resetMs = 2000) {
  const [status, setStatus] = useState("idle");
  const timerRef = useRef(null); // a ref: changing it must not re-render

  // STEP 2: cleanup on unmount, so no timer fires after the component is gone.
  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  async function copy(text) {
    let nextStatus = "copied";
    try {
      // COMMON MISTAKE: calling this with no guard. navigator.clipboard is undefined on
      // plain HTTP pages and in jsdom, and the promise rejects if permission is denied.
      // Inside try/catch both cases land in the same fallback.
      await navigator.clipboard.writeText(text);
    } catch {
      try {
        legacyCopy(text);
      } catch {
        nextStatus = "failed";
      }
    }

    // STEP 3: show the result, then go back to idle.
    setStatus(nextStatus);
    // INTERVIEW TIP: clear the OLD timer first, otherwise a second click would be
    // reset early by the first click's timeout.
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setStatus("idle"), resetMs);
  }

  return { status, copy };
}

// STEP 4: a small presentational component that uses the hook.
function CopyButton({ text, label = "Copy" }) {
  const { status, copy } = useCopyToClipboard();

  const labels = { idle: label, copied: "Copied!", failed: "Copy failed" };
  const announcement = { idle: "", copied: "Copied to clipboard", failed: "Copy failed" };

  return (
    <>
      <button type="button" className={`copy ${status}`} onClick={() => copy(text)} disabled={!text}>
        {labels[status]}
      </button>
      {/* Screen readers do not notice a label change on their own. A live region tells them. */}
      <span className="sr-only" aria-live="polite">
        {announcement[status]}
      </span>
    </>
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
          {/* Same hook, second instance: each button has its own status and timer. */}
          <CopyButton text={value} />
        </div>
      </section>
    </main>
  );
}
