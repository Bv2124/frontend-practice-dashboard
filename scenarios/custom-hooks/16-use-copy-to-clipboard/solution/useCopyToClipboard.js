/**
 * WHAT:  useCopyToClipboard() gives you copy(text), a `copied` flag that
 *        resets itself, and the last `error`.
 * WHY:   Small but realistic. It tests async/await, feature detection of
 *        browser APIs, timer cleanup and a graceful fallback.
 * HOW:
 *   1. copy() tries navigator.clipboard.writeText (async, secure context only).
 *   2. If that API is missing it falls back to a hidden textarea + execCommand.
 *   3. Success sets copied = true and starts a reset timer kept in a ref.
 *   4. Failure stores the error and resolves false. copy() never throws.
 * EDGE CASES: no clipboard API (HTTP page, old browser), permission denied,
 *             rapid double copy, unmount before the timer fires, SSR.
 */
import { useCallback, useEffect, useRef, useState } from "react";

// STEP 1: the low level writer. Returns a Promise that rejects on failure.
async function writeToClipboard(text) {
  // INTERVIEW TIP: feature detect. navigator.clipboard only exists on HTTPS or localhost.
  if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  // Fallback for old browsers and insecure pages.
  if (typeof document === "undefined" || typeof document.execCommand !== "function") {
    throw new Error("Clipboard is not supported in this environment");
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", ""); // do not pop up the mobile keyboard
  textarea.style.position = "fixed"; // do not scroll the page
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    const ok = document.execCommand("copy");
    if (!ok) {
      throw new Error("The browser rejected the copy command");
    }
  } finally {
    // COMMON MISTAKE: leaving the temporary textarea in the page.
    document.body.removeChild(textarea);
  }
}

export default function useCopyToClipboard({ resetAfter = 2000 } = {}) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(null);

  // The reset timer id lives in a ref: changing it must not re-render.
  const timerRef = useRef(null);

  // STEP 2: clear the timer on unmount so nothing runs afterwards.
  // COMMON MISTAKE: a forgotten timer calls setState on an unmounted component.
  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  // STEP 3: copy() is stable (useCallback) and never throws.
  const copy = useCallback(
    async (text) => {
      setError(null);
      try {
        await writeToClipboard(text);
        setCopied(true);

        // COMMON MISTAKE: not clearing the old timer. Two quick copies would let
        // the first timer flip `copied` back to false too early.
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setCopied(false), resetAfter);
        return true;
      } catch (err) {
        // STEP 4: failures become state, not exceptions.
        setCopied(false);
        setError(err instanceof Error ? err : new Error(String(err)));
        return false;
      }
    },
    [resetAfter]
  );

  return { copy, copied, error };
}
