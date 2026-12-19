"use client";
/**
 * WHAT:  useDebounce(value, delay): returns a copy of `value` that only changes after the user stopped changing it.
 * WHY:   The #1 search-box question. Without it, typing "norway" fires 6 requests, one per letter.
 * HOW:
 *   1. Every time `value` changes, start a timer for `delay` ms.
 *   2. If `value` changes again before the timer ends, the effect cleanup cancels the old timer.
 *   3. When the timer finally fires, store the value. Components that use the returned value re-render once.
 * EDGE CASES: unmount while the timer is pending (cleanup clears it), delay changes.
 * Analogy: an elevator door that stays open while people keep walking in, and only closes after a quiet moment.
 */
import { useEffect, useState } from "react";

export function useDebounce(value, delay = 350) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay); // STEP 1
    // INTERVIEW TIP: the cleanup function IS the debounce. Forgetting it turns this into a plain delay.
    return () => clearTimeout(timer); // STEP 2
  }, [value, delay]);

  return debounced; // STEP 3 happens in the timer callback above
}
