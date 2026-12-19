/**
 * WHAT:  useMediaQuery(query) returns true while the browser matches a CSS
 *        media query, and re-renders when that answer changes.
 * WHY:   Tests browser API wrapping, effect cleanup and SSR safety.
 *        Responsive logic in JS (not just CSS) is a very common need.
 * HOW:
 *   1. getMatches() reads window.matchMedia(query).matches, guarded for the server.
 *   2. Lazy useState gives the right value on the first client render.
 *   3. An effect keyed on [query] subscribes to the MediaQueryList "change" event.
 *   4. The cleanup removes the same handler.
 * EDGE CASES: no window (SSR), no matchMedia (old runners), query changes,
 *             old Safari without addEventListener, unmount.
 */
import { useEffect, useState } from "react";

// STEP 1: a safe reader.
// COMMON MISTAKE: calling window.matchMedia during render without this guard.
// On the server `window` is undefined, so it throws "window is not defined".
function getMatches(query) {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(query).matches;
}

export default function useMediaQuery(query) {
  // STEP 2: lazy initial state. The function runs once, so the very first
  // client render is already correct (no flash of the wrong layout).
  // INTERVIEW TIP: with server rendering this can differ from the server's
  // HTML (false) and cause a hydration warning. Mention useSyncExternalStore.
  const [matches, setMatches] = useState(() => getMatches(query));

  useEffect(() => {
    // STEP 3: bail out where the API does not exist.
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }

    const list = window.matchMedia(query);
    const onChange = (event) => setMatches(event.matches);

    // The query might have changed since the last render, so sync once.
    setMatches(list.matches);

    // Old Safari (before 14) only has addListener / removeListener.
    if (typeof list.addEventListener === "function") {
      list.addEventListener("change", onChange);
    } else if (typeof list.addListener === "function") {
      list.addListener(onChange);
    }

    // STEP 4: cleanup. Remove the SAME function we added.
    // COMMON MISTAKE: forgetting this leaks a listener per mount and per query change.
    return () => {
      if (typeof list.removeEventListener === "function") {
        list.removeEventListener("change", onChange);
      } else if (typeof list.removeListener === "function") {
        list.removeListener(onChange);
      }
    };
  }, [query]);

  return matches;
}
