/**
 * WHAT:  useTimeout(callback, delay) runs `callback` once after `delay` ms and
 *        returns { reset, clear } to restart or cancel the timer.
 * WHY:   Tests whether you can combine refs, useCallback and effect cleanup.
 *        Toasts, "saved" badges and auto-logout all need this.
 * HOW:
 *   1. Keep the latest callback in a ref (no stale closure).
 *   2. Keep the timer id in a ref so event handlers can cancel it.
 *   3. `reset` clears the old timer and starts a new one.
 *   4. An effect starts the timer on mount / delay change and clears it on cleanup.
 * EDGE CASES: delay = null (disabled), delay = 0, unmount before it fires,
 *             clear after it already fired, reset called many times in a row.
 */
import { useCallback, useEffect, useRef } from "react";

export default function useTimeout(callback, delay) {
  const savedCallback = useRef(callback);
  const timeoutRef = useRef(null);

  // STEP 1: always remember the newest callback.
  // Stale closure = a timer that still calls an old version of your function.
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // STEP 2: clear() cancels a pending timer. Safe to call any time.
  const clear = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  // STEP 3: reset() = clear + start again. It never leaves two timers alive.
  // COMMON MISTAKE: calling setTimeout without clearing the previous id first.
  const reset = useCallback(() => {
    clear();
    // INTERVIEW TIP: compare with null, not `!delay`, because 0 is a valid delay.
    if (delay === null || delay === undefined) {
      return;
    }
    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null; // it fired, so there is nothing left to cancel
      savedCallback.current();
    }, delay);
  }, [delay, clear]);

  // STEP 4: start on mount (and when delay changes), stop on unmount.
  // COMMON MISTAKE: no cleanup means the callback runs after the component is gone.
  useEffect(() => {
    reset();
    return clear;
  }, [reset, clear]);

  return { reset, clear };
}
