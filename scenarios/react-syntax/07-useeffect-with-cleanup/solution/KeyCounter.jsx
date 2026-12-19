import { useEffect, useState } from "react";

/**
 * WHAT:  Counts key presses anywhere on the page and mirrors the count in the tab title.
 * WHY:   useEffect with cleanup and a correct dependency array is the classic hooks question.
 * HOW:
 *   1. Keep the count in state.
 *   2. Effect 1 writes the count to document.title; it depends on [count].
 *   3. Effect 2 adds a window keydown listener once ([]) and returns a cleanup that removes it.
 *   4. Update state with the functional form so the effect needs no deps.
 * EDGE CASES: StrictMode mounts twice in dev; the cleanup makes that harmless.
 */
export default function KeyCounter() {
  const [count, setCount] = useState(0);

  // STEP 1: sync an outside thing (the tab title) with state. Re-runs when count changes.
  useEffect(() => {
    document.title = `Keys: ${count}`;
  }, [count]);

  // STEP 2: subscribe ONCE. The empty array means "run after mount only".
  useEffect(() => {
    // STEP 3: the handler lives inside the effect, so add and remove share the same function.
    // INTERVIEW TIP: the functional update means the handler never reads a stale `count`.
    const onKeyDown = () => setCount((c) => c + 1);
    window.addEventListener("keydown", onKeyDown);

    // STEP 4: cleanup. Runs on unmount (and before the effect re-runs).
    // COMMON MISTAKE: no cleanup, so the listener stays alive and leaks after unmount.
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return <p>Keys pressed: {count}</p>;
}
