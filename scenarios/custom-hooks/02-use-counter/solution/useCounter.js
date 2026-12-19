/**
 * WHAT:  useCounter, a hook that owns a number plus increment, decrement, reset and set.
 * WHY:   Shows custom hook design: options object, bounds, stable callbacks,
 *        functional updates and a clear return shape.
 * HOW:
 *   1. Read min, max and step from the options (with defaults).
 *   2. Make a clamp() helper, every value passes through it.
 *   3. Store the count with a lazy initialiser that clamps the initial value.
 *   4. Build each action with useCallback and a functional update.
 *   5. Return an object with the value and the actions.
 * EDGE CASES: initial value outside bounds, set() with an updater, two calls in one handler.
 */
import { useCallback, useState } from "react";

export function useCounter(initialValue = 0, options = {}) {
  // STEP 1: options with defaults. Infinity means "no limit".
  const { min = -Infinity, max = Infinity, step = 1 } = options;

  // STEP 2: one place that enforces the bounds.
  // INTERVIEW TIP: centralising the rule means no action can forget it.
  const clamp = useCallback((value) => Math.min(max, Math.max(min, value)), [min, max]);

  // STEP 3: lazy initialiser. The function runs only on the first render.
  const [count, setCount] = useState(() => clamp(initialValue));

  // STEP 4: stable actions.
  // COMMON MISTAKE: setCount(count + step) reads a stale `count` when called twice
  // in a row. The functional form `c => ...` always receives the latest value.
  const increment = useCallback(() => setCount((c) => clamp(c + step)), [clamp, step]);
  const decrement = useCallback(() => setCount((c) => clamp(c - step)), [clamp, step]);

  // COMMON MISTAKE: forgetting initialValue in the dependency list means reset()
  // would jump back to an old initial value (stale closure).
  const reset = useCallback(() => setCount(clamp(initialValue)), [clamp, initialValue]);

  // set accepts a number or an updater function, just like useState's setter.
  const set = useCallback(
    (next) => setCount((c) => clamp(typeof next === "function" ? next(c) : next)),
    [clamp]
  );

  // STEP 5: an object, because consumers usually need only some of these.
  return { count, increment, decrement, reset, set };
}
