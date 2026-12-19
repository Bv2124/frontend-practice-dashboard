/**
 * WHAT:  useDebounce, a hook that returns a delayed, "settled" copy of a fast changing value.
 * WHY:   Classic interview question. It tests useEffect cleanup, timers and the idea
 *        of "wait until the user stops typing" for search boxes and autosave.
 * HOW:
 *   1. Keep the settled value in state, starting equal to the input.
 *   2. In an effect, start a setTimeout that copies the input into state.
 *   3. The cleanup clears the timeout, so every new change restarts the wait.
 *   4. Return the settled value.
 * EDGE CASES: first render, unmount while a timer is pending, delay changes, StrictMode.
 */
import { useEffect, useState } from "react";

export function useDebounce(value, delay = 500) {
  // STEP 1: the settled value. Starting with `value` avoids an empty flash on mount.
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    // STEP 2: schedule the update. Analogy: someone walks into the elevator,
    // the "close doors" countdown starts again.
    const id = setTimeout(() => setDebounced(value), delay);

    // STEP 3: cleanup runs before the next effect and on unmount.
    // COMMON MISTAKE: forgetting this means every keystroke fires its own timer,
    // so nothing is debounced and setState can run after unmount.
    return () => clearTimeout(id);
    // INTERVIEW TIP: `delay` is a dependency too, a new delay must restart the timer.
  }, [value, delay]);

  // STEP 4: consumers use this as their trigger: useEffect(() => search(q), [q]).
  return debounced;
}
