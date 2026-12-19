import { useState } from "react";

/**
 * useLocalStorage(key, initialValue) -> [value, setValue]
 *
 * Works like useState, but the value is saved in localStorage as JSON.
 * setValue accepts a value OR an updater function (prev => next).
 */
export function useLocalStorage(key, initialValue) {
  // TODO: read the stored value lazily, inside try/catch.
  // Hint: const raw = window.localStorage.getItem(key); raw === null means "missing".
  // Hint: JSON.parse(raw) can throw on corrupt text, fall back to initialValue.
  const [value, setValueState] = useState(initialValue);

  // TODO: setValue should (1) resolve updater functions, (2) update state,
  // (3) write JSON.stringify(next) to localStorage inside try/catch.
  const setValue = (next) => {
    setValueState(next);
  };

  // TODO: useEffect that listens to the window "storage" event (other tabs)
  // and to a custom same-tab event, then updates the state. Clean up both listeners.

  return [value, setValue];
}
