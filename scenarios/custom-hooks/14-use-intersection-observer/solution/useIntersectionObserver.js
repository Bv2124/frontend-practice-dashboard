/**
 * WHAT:  useIntersectionObserver(options) tells you if an element is visible.
 *        Returns { ref, isIntersecting, entry }.
 * WHY:   Powers lazy images, reveal animations and infinite scroll. It tests
 *        refs, effect cleanup and guarding browser-only APIs.
 * HOW:
 *   1. A callback ref (setNode) stores the element in state.
 *   2. An effect creates an IntersectionObserver for that node.
 *   3. Each notification is saved in state, so the component re-renders.
 *   4. The cleanup disconnects the observer.
 * EDGE CASES: no IntersectionObserver (server, old browsers, tests), node
 *             changes, array thresholds, freezeOnceVisible, unmount.
 */
import { useEffect, useState } from "react";

export default function useIntersectionObserver({
  threshold = 0,
  root = null,
  rootMargin = "0px",
  freezeOnceVisible = false,
} = {}) {
  // STEP 1: keep the element in STATE (callback ref), not in a useRef.
  // COMMON MISTAKE: useRef + effect with [ref.current]. Changing a ref does not
  // re-render, so if the node mounts after the effect ran you never observe it.
  const [node, setNode] = useState(null);
  const [entry, setEntry] = useState(null);

  const isIntersecting = Boolean(entry && entry.isIntersecting);

  // Once visible and frozen, we no longer need the observer at all.
  const frozen = freezeOnceVisible && isIntersecting;

  // STEP 2: arrays are compared by reference. `threshold={[0, 0.5]}` written
  // inline is a NEW array every render and would recreate the observer each time.
  // A string key is stable, so we depend on it and rebuild the array inside.
  const thresholdKey = Array.isArray(threshold) ? threshold.join(",") : String(threshold);

  useEffect(() => {
    // STEP 3: guard. No element, already frozen, or no browser support.
    // INTERVIEW TIP: always guard browser-only APIs so SSR and jsdom do not crash.
    if (!node || frozen || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const thresholds = thresholdKey.split(",").map(Number);

    // The callback gets an ARRAY of entries. We observe one node, so entries[0].
    const observer = new IntersectionObserver(
      ([firstEntry]) => setEntry(firstEntry),
      { threshold: thresholds.length === 1 ? thresholds[0] : thresholds, root, rootMargin }
    );
    observer.observe(node);

    // STEP 4: cleanup.
    // COMMON MISTAKE: forgetting disconnect() leaks observers that keep firing.
    return () => observer.disconnect();
  }, [node, frozen, thresholdKey, root, rootMargin]);

  return { ref: setNode, isIntersecting, entry };
}
