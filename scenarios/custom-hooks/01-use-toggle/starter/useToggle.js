import { useState } from "react";

/**
 * useToggle(initialValue = false) -> [value, toggle]
 *
 * toggle()      flips the value
 * toggle(true)  sets exactly true (only booleans count, events do not)
 */
export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  // TODO: build `toggle` with useCallback (import it from "react").
  // Hint: with no boolean argument, flip with setValue(v => !v).
  // Hint: with a boolean argument, set it: setValue(next).
  // Hint: onClick={toggle} passes an event, so check typeof next === "boolean".
  const toggle = () => {};

  return [value, toggle];
}
