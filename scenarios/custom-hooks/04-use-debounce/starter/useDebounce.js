import { useState } from "react";

/**
 * useDebounce(value, delay = 500) -> debouncedValue
 *
 * Returns `value`, but only after it stopped changing for `delay` ms.
 */
export function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);

  // TODO: add a useEffect (import it from "react") that depends on [value, delay].
  // Hint: const id = setTimeout(() => setDebounced(value), delay);
  // Hint: return a cleanup function that calls clearTimeout(id).

  // The stub returns the first value forever, so the demo mounts without crashing.
  return debounced;
}
