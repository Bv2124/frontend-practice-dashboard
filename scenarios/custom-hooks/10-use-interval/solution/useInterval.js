/**
 * WHAT:  useInterval(callback, delay) runs `callback` every `delay` ms.
 *        `delay = null` pauses the timer.
 * WHY:   Interviewers ask this to see if you understand stale closures.
 *        The "obvious" setInterval-in-useEffect version is subtly broken.
 * HOW:
 *   1. Save the latest callback in a ref (the "sticky note").
 *   2. Start ONE interval that calls savedCallback.current() (the "alarm clock").
 *   3. The interval effect depends only on `delay`, so a new callback never restarts it.
 *   4. Clean up with clearInterval when the delay changes or the component unmounts.
 * EDGE CASES: delay = null (paused), delay = 0 (valid, very fast), unmount,
 *             delay changing while running, StrictMode double mount.
 */
import { useEffect, useRef } from "react";

export default function useInterval(callback, delay) {
  // STEP 1: remember the latest callback.
  // A ref is a box that survives renders and does NOT cause a re-render when changed.
  const savedCallback = useRef(callback);

  // STEP 2: update the box after every render in which the callback changed.
  // COMMON MISTAKE: skipping this and using `callback` straight inside setInterval.
  // The interval would keep calling the FIRST callback, with the first `count`.
  // Stale closure = a function that carries an old backpack of values.
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // STEP 3: set up the interval. Only `delay` can restart it.
  useEffect(() => {
    // INTERVIEW TIP: `null` is the pause switch. Check for null explicitly,
    // because 0 is a legal delay and `!delay` would wrongly pause it.
    if (delay === null || delay === undefined) {
      return undefined;
    }

    // The arrow function reads the ref at tick time, so it is always up to date.
    const id = setInterval(() => {
      savedCallback.current();
    }, delay);

    // STEP 4: cleanup.
    // COMMON MISTAKE: forgetting this leaks timers and updates unmounted components.
    // It also keeps StrictMode (mount, unmount, mount) down to exactly one timer.
    return () => clearInterval(id);
  }, [delay]);
}
