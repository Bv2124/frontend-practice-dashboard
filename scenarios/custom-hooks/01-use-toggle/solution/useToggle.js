/**
 * WHAT:  useToggle, a custom hook that owns a boolean and a function to flip it.
 * WHY:   Interviewers use it to check that you understand custom hooks (logic reuse,
 *        not state sharing), functional updates, useCallback and the event-argument trap.
 * HOW:
 *   1. Store the boolean with useState.
 *   2. Build `toggle` with useCallback so its identity never changes.
 *   3. Inside, flip with a functional update, or set an explicit boolean if one is given.
 *   4. Return [value, toggle] like useState does.
 * EDGE CASES: toggle passed straight to onClick (receives an event), two calls in one handler.
 */
import { useCallback, useState } from "react";

export function useToggle(initialValue = false) {
  // STEP 1: the state. Each component that calls the hook gets its OWN copy.
  // Analogy: the hook is a blueprint for a light switch, not one shared switch.
  const [value, setValue] = useState(initialValue);

  // STEP 2: a stable toggle function.
  // INTERVIEW TIP: useCallback with [] means the function is created once.
  // setValue from useState is already stable, so no dependency is needed.
  const toggle = useCallback((next) => {
    // STEP 3: explicit boolean wins, otherwise flip.
    // COMMON MISTAKE: `onClick={toggle}` passes a click EVENT as `next`.
    // An event is truthy, so without this typeof check it would set the value
    // to the event object and the toggle would never turn off again.
    if (typeof next === "boolean") {
      setValue(next);
    } else {
      // COMMON MISTAKE: setValue(!value) reads a stale `value` when called
      // twice in one handler. The functional form reads the latest value.
      setValue((v) => !v);
    }
  }, []);

  // STEP 4: return a tuple so callers can rename: const [open, toggleOpen] = useToggle().
  return [value, toggle];
}
