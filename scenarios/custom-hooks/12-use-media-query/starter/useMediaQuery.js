import { useEffect, useState } from "react";

/**
 * useMediaQuery(query) -> boolean
 *
 * true while the browser matches the CSS media query, e.g. "(max-width: 600px)".
 * Right now it always returns false, so the demo never reacts.
 */

// TODO 1: write getMatches(query).
// It must return false when `window` or `window.matchMedia` does not exist
// (server rendering), otherwise window.matchMedia(query).matches.
function getMatches(query) {
  return false;
}

export default function useMediaQuery(query) {
  // TODO 2: use getMatches(query) as a LAZY initial state: useState(() => getMatches(query)).
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    // TODO 3: subscribe to changes.
    // - If window.matchMedia is not available, return early.
    // - const list = window.matchMedia(query); then setMatches(list.matches).
    // - const onChange = (event) => setMatches(event.matches);
    // - list.addEventListener("change", onChange);
    // - return a cleanup that calls list.removeEventListener("change", onChange).
  }, [query]);

  return matches;
}
