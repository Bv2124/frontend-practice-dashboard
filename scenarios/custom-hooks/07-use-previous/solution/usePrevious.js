/**
 * WHAT:  usePrevious, a hook that returns the value from the previous render.
 * WHY:   Small but tricky. It tests whether you understand refs, the render versus
 *        effect order and why not to use state for "memory".
 * HOW:
 *   1. Create a ref that holds the old value.
 *   2. Return ref.current during render, it still contains the PREVIOUS value.
 *   3. After the render, an effect copies the current value into the ref.
 * EDGE CASES: first render (undefined), unrelated re-renders, StrictMode double effects.
 */
import { useEffect, useRef } from "react";

export function usePrevious(value) {
  // STEP 1: a ref is a box that survives renders. Writing to it does NOT re-render.
  // Analogy: a rear view mirror that is only moved after you drive on.
  const ref = useRef(undefined);

  // STEP 2: update the box AFTER the render has been returned.
  // INTERVIEW TIP: effects run after render, so this line runs later than the
  // `return` below. That is why the caller still sees the OLD value.
  // COMMON MISTAKE: writing `ref.current = value` directly in the render body is a
  // side effect during render. Do it in an effect.
  useEffect(() => {
    ref.current = value;
  }); // no dependency array on purpose: run after every render

  // STEP 3: during this render, ref.current is the value from the previous render.
  // COMMON MISTAKE: using useState here would cause an extra re-render each time.
  return ref.current;
}
