import { useCallback, useEffect, useRef, useState } from "react";

/**
 * useCopyToClipboard({ resetAfter = 2000 }) -> { copy, copied, error }
 *
 * copy(text) puts text on the clipboard and resolves true or false.
 * Right now copy() does nothing, so the demo buttons never say "Copied!".
 */
export default function useCopyToClipboard({ resetAfter = 2000 } = {}) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(null);
  const timerRef = useRef(null);

  // TODO 1: clear the reset timer when the component unmounts.
  // Hint: useEffect(() => () => clearTimeout(timerRef.current), []);

  const copy = useCallback(
    async (text) => {
      // TODO 2: clear the previous error, then try to write `text`.
      // - If navigator.clipboard?.writeText exists, await it.
      // - Otherwise use the textarea + document.execCommand("copy") fallback.
      // TODO 3: on success setCopied(true) and schedule setCopied(false) after
      // `resetAfter` ms (store the timer id in timerRef, clear the old one first).
      // TODO 4: on failure setError(err) and return false. Never throw.
      return false;
    },
    [resetAfter]
  );

  return { copy, copied, error };
}
