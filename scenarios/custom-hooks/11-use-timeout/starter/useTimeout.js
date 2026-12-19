import { useCallback, useEffect, useRef } from "react";

/**
 * useTimeout(callback, delay) -> { reset, clear }
 *
 * Runs `callback` once after `delay` ms. `delay === null` disables it.
 * `reset()` restarts the countdown, `clear()` cancels it.
 * The demo in App.js already uses both controls.
 */
export default function useTimeout(callback, delay) {
  const savedCallback = useRef(callback);
  const timeoutRef = useRef(null);

  // TODO 1: keep the latest callback in the ref (a useEffect that depends on [callback]).

  // TODO 2: clear() cancels the pending timer.
  // Hint: if timeoutRef.current is not null, clearTimeout it and set the ref back to null.
  const clear = useCallback(() => {}, []);

  // TODO 3: reset() clears the old timer, then (unless delay is null)
  // starts a new setTimeout that calls savedCallback.current().
  // Remember to set timeoutRef.current = null when the timer fires.
  const reset = useCallback(() => {}, []);

  // TODO 4: start the timer on mount / when delay changes, and clean up on unmount.
  // Hint: useEffect(() => { reset(); return clear; }, [reset, clear]);

  return { reset, clear };
}
