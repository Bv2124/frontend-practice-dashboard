import { useState } from "react";

/**
 * useCounter(initialValue = 0, { min = -Infinity, max = Infinity, step = 1 })
 *   -> { count, increment, decrement, reset, set }
 *
 * count is ALWAYS inside [min, max].
 */
export function useCounter(initialValue = 0, options = {}) {
  const { min = -Infinity, max = Infinity, step = 1 } = options;

  // TODO: write clamp(value) so the result is never below min or above max.
  // Hint: Math.min(max, Math.max(min, value))
  const clamp = (value) => value;

  const [count, setCount] = useState(() => clamp(initialValue));

  // TODO: implement the actions with functional updates and clamp.
  // Hint: setCount(c => clamp(c + step))
  // TODO: wrap each action in useCallback (import it from "react") and list the right dependencies.
  const increment = () => {};
  const decrement = () => {};
  const reset = () => {};
  const set = () => {};

  return { count, increment, decrement, reset, set };
}
