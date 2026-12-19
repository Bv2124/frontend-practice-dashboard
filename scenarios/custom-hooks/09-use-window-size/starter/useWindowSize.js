import { useState } from "react";

/**
 * useWindowSize() -> { width, height }
 *
 * Re-renders the component whenever the window is resized.
 * Must not crash when `window` does not exist (server side rendering).
 */
export function useWindowSize() {
  // TODO: initialise from window.innerWidth / innerHeight, but only when
  //       typeof window !== "undefined" (otherwise use 0).
  const [size] = useState({ width: 0, height: 0 });

  // TODO: add a useEffect (import it) with [] dependencies:
  //   - define handleResize that calls setSize({ width: window.innerWidth, height: window.innerHeight })
  //   - window.addEventListener("resize", handleResize)
  //   - call handleResize() once to sync
  //   - return a cleanup that removes the listener

  return size;
}
