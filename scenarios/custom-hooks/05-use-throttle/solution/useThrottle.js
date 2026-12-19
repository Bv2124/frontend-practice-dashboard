/**
 * WHAT:  useThrottle, a hook that returns a rate limited copy of a fast changing value.
 * WHY:   Tests the debounce vs throttle distinction, useRef vs useState and effect cleanup.
 * HOW:
 *   1. Keep the released value in state and the last release time in a ref.
 *   2. When `value` changes, measure how long ago the last release was.
 *   3. If a full interval has passed, release immediately (leading edge).
 *   4. Otherwise schedule a release for the remaining time (trailing edge).
 *   5. Cleanup clears the pending timer, so only the newest value is ever released.
 * EDGE CASES: first change after mount, value stops changing, unmount, interval changes.
 */
import { useEffect, useRef, useState } from "react";

export function useThrottle(value, interval = 1000) {
  // STEP 1: released value (state) and last release time (ref).
  // INTERVIEW TIP: a ref is a box React does not watch. Writing it does not re-render,
  // which is exactly what we want for a timestamp.
  const [throttled, setThrottled] = useState(value);
  const lastRun = useRef(0);

  useEffect(() => {
    // STEP 2: how long since we last released a value?
    const elapsed = Date.now() - lastRun.current;

    function release() {
      lastRun.current = Date.now();
      setThrottled(value);
    }

    // STEP 3: window is over, release now (leading edge).
    if (elapsed >= interval) {
      release();
      return undefined;
    }

    // STEP 4: still inside the window, release when it ends (trailing edge).
    // Analogy: the bouncer says "you are next in 3 seconds".
    const id = setTimeout(release, interval - elapsed);

    // STEP 5: a newer value replaces the pending one. Without this cleanup old timers
    // would still fire (COMMON MISTAKE) and could even run after unmount.
    return () => clearTimeout(id);
  }, [value, interval]);

  return throttled;
}
