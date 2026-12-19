/**
 * WHAT:  useWindowSize, a hook that returns { width, height } of the browser window
 *        and updates when the window is resized.
 * WHY:   Tests effect cleanup with browser events and SSR awareness (no `window` on the server).
 * HOW:
 *   1. Read the size safely (0 on the server) for the initial state.
 *   2. In an effect with [] add a "resize" listener that updates the state.
 *   3. Call the handler once to sync with the real size after mount.
 *   4. Cleanup removes the very same listener function.
 * EDGE CASES: SSR, many resize events per second, unmount, multiple components using the hook.
 */
import { useEffect, useState } from "react";

// STEP 1: one small helper, used for the initial value and for every update.
function getSize() {
  // COMMON MISTAKE: reading `window` unguarded crashes server rendering (Next.js, tests without DOM).
  if (typeof window === "undefined") return { width: 0, height: 0 };
  return { width: window.innerWidth, height: window.innerHeight };
}

export function useWindowSize() {
  // Lazy initialiser: getSize runs once, not on every render.
  const [size, setSize] = useState(getSize);

  useEffect(() => {
    // STEP 2: the listener. A named function, so we can remove the same reference later.
    function handleResize() {
      setSize(getSize());
    }

    window.addEventListener("resize", handleResize);

    // STEP 3: sync once. On the server the initial state was 0, and the real window may
    // have changed between the first render and this effect.
    handleResize();

    // STEP 4: cleanup. Analogy: tell the tailor to stop measuring when you leave the shop.
    // COMMON MISTAKE: skipping this leaks a listener on every mount (worse in StrictMode).
    return () => window.removeEventListener("resize", handleResize);
    // INTERVIEW TIP: empty deps = subscribe once. Do not list `size` here, or you would
    // re-attach the listener on every resize.
  }, []);

  return size;
}
