import { useEffect, useRef } from "react";

/**
 * useInterval(callback, delay)
 *
 * Runs `callback` every `delay` ms. `delay === null` means paused.
 * The demo in App.js already uses this hook in three components.
 * Right now nothing ticks. Finish the hook so they all work.
 */
export default function useInterval(callback, delay) {
  // TODO 1: keep the latest callback in a ref.
  // Hint: const savedCallback = useRef(callback);
  // then update savedCallback.current inside a useEffect that depends on [callback].
  const savedCallback = useRef(callback);

  // TODO 2: start the timer in a second useEffect that depends ONLY on [delay].
  // - If delay is null, return early (paused, no timer).
  // - Otherwise: const id = setInterval(() => savedCallback.current(), delay);
  // - Return a cleanup function that calls clearInterval(id).
  useEffect(() => {
    // your code here
  }, [delay]);
}
