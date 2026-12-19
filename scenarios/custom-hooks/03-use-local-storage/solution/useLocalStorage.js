/**
 * WHAT:  useLocalStorage, a useState look alike that persists to window.localStorage.
 * WHY:   Interviewers love it: lazy init, JSON safety, updater functions, effect
 *        cleanup, cross-tab sync and "what about SSR?" all fit in 40 lines.
 * HOW:
 *   1. Read the key lazily in the useState initialiser (safe JSON.parse).
 *   2. The setter resolves updater functions, saves JSON, then notifies listeners.
 *   3. A useEffect listens to "storage" (other tabs) and a custom event (same tab).
 *   4. The effect cleanup removes both listeners.
 * EDGE CASES: missing key, corrupt JSON, storage blocked or full, key changes, StrictMode.
 */
import { useCallback, useEffect, useRef, useState } from "react";

// Name of our own same-tab event. The browser "storage" event does NOT fire in the
// tab that made the change, so we send our own message to the other hook instances.
const SAME_TAB_EVENT = "use-local-storage";

// STEP 1: a safe reader. Never throws. Returns the fallback on any problem.
function readValue(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    // getItem returns null when the key does not exist.
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    // COMMON MISTAKE: no try/catch. Corrupt JSON or a blocked storage would crash the app.
    return fallback;
  }
}

export function useLocalStorage(key, initialValue) {
  // STEP 2: lazy initialiser, so storage is read once and not on every render.
  const [value, setValueState] = useState(() => readValue(key, initialValue));

  // Keep the latest value in a ref so the setter can stay stable (no stale closure).
  const valueRef = useRef(value);
  valueRef.current = value;

  // STEP 3: the setter. Same contract as useState: value or updater.
  const setValue = useCallback(
    (next) => {
      const resolved = typeof next === "function" ? next(valueRef.current) : next;
      // Update the ref right away so two calls in one handler chain correctly.
      valueRef.current = resolved;
      setValueState(resolved);
      try {
        window.localStorage.setItem(key, JSON.stringify(resolved));
      } catch {
        // Quota exceeded or private mode: keep working in memory only.
      }
      // Tell other hook instances in this tab that the key changed.
      window.dispatchEvent(new CustomEvent(SAME_TAB_EVENT, { detail: { key } }));
    },
    [key]
  );

  // STEP 4: stay in sync with other components and other tabs.
  useEffect(() => {
    function sync(event) {
      // "storage" events carry event.key. Our custom event carries detail.key.
      const changedKey = event.type === "storage" ? event.key : event.detail?.key;
      // event.key is null when storage was cleared, so re-read in that case too.
      if (changedKey === key || changedKey === null) {
        setValueState(readValue(key, initialValue));
      }
    }
    window.addEventListener("storage", sync);
    window.addEventListener(SAME_TAB_EVENT, sync);

    // COMMON MISTAKE: forgetting this cleanup leaks listeners (and doubles them in StrictMode).
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(SAME_TAB_EVENT, sync);
    };
    // initialValue is only a fallback; we deliberately do not re-subscribe when an
    // inline object literal changes identity on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // INTERVIEW TIP: in Next.js the server has no window, so reading in useState would
  // cause a hydration mismatch. Read after mount, or use useSyncExternalStore.
  return [value, setValue];
}
