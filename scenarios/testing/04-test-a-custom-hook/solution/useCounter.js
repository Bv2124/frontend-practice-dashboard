import { useCallback, useState } from "react";

// A counter hook with a step and optional min / max limits.
// Returns { count, increment, decrement, reset }.
export default function useCounter({ initial = 0, step = 1, min = -Infinity, max = Infinity } = {}) {
  // Keep every value inside [min, max].
  const clamp = useCallback((value) => Math.min(max, Math.max(min, value)), [min, max]);

  const [count, setCount] = useState(() => clamp(initial));

  // Functional updates (c => ...) always read the latest value, so rapid calls add up.
  const increment = useCallback(() => setCount((c) => clamp(c + step)), [clamp, step]);
  const decrement = useCallback(() => setCount((c) => clamp(c - step)), [clamp, step]);
  const reset = useCallback(() => setCount(clamp(initial)), [clamp, initial]);

  return { count, increment, decrement, reset };
}
