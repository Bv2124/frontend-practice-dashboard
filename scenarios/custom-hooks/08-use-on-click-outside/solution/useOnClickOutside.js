/**
 * WHAT:  useOnClickOutside, a hook that fires a callback when the user presses
 *        outside a referenced element (dropdowns, popovers, modals).
 * WHY:   Tests DOM events, refs, effect cleanup and the "latest handler in a ref" pattern.
 * HOW:
 *   1. Keep the latest handler in a ref so the effect does not depend on it.
 *   2. In an effect, add mousedown and touchstart listeners to document.
 *   3. If the event target is inside ref.current, ignore it. Otherwise call the handler.
 *   4. Cleanup removes both listeners.
 * EDGE CASES: ref not attached yet, clicks on children, new inline handler each render, unmount.
 */
import { useEffect, useRef } from "react";

export function useOnClickOutside(ref, handler) {
  // STEP 1: remember the newest handler without re-subscribing.
  // COMMON MISTAKE: listing `handler` in the effect dependencies. An inline arrow is a
  // new function every render, so the listeners would be removed and re-added each time.
  const handlerRef = useRef(handler);
  useEffect(() => {
    handlerRef.current = handler;
  });

  useEffect(() => {
    // STEP 2: one listener function, so we can remove the very same reference later.
    function listener(event) {
      const element = ref.current;
      // Ignore when not mounted, or when the press happened inside (children included).
      // COMMON MISTAKE: `event.target === element` misses clicks on child nodes.
      if (!element || element.contains(event.target)) return;
      // STEP 3: outside press. Use the newest handler.
      handlerRef.current(event);
    }

    // INTERVIEW TIP: mousedown (not click) closes earlier and avoids "press inside,
    // drag outside, release" surprises. touchstart covers phones.
    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    // STEP 4: cleanup. Analogy: take the tent down when the market closes.
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref]);
}
