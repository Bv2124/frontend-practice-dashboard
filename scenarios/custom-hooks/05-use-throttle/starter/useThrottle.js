import { useState } from "react";

/**
 * useThrottle(value, interval = 1000) -> throttledValue
 *
 * Releases at most one new value per `interval` ms, and never loses the last one.
 */
export function useThrottle(value, interval = 1000) {
  const [throttled, setThrottled] = useState(value);

  // TODO: create `const lastRun = useRef(0)` (import useRef) to remember the last release time.

  // TODO: add a useEffect on [value, interval]:
  //   elapsed = Date.now() - lastRun.current
  //   if elapsed >= interval -> release now (set lastRun and setThrottled(value))
  //   else -> setTimeout to release after (interval - elapsed)
  //   return a cleanup that clears the timeout.

  // The stub never updates, so the demo mounts without crashing.
  return throttled;
}
