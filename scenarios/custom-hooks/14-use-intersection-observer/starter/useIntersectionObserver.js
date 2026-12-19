import { useEffect, useState } from "react";

/**
 * useIntersectionObserver({ threshold, root, rootMargin, freezeOnceVisible })
 *   -> { ref, isIntersecting, entry }
 *
 * Attach `ref` to an element. `isIntersecting` is true while it is visible.
 * Right now `ref` does nothing and isIntersecting is always false,
 * so the demo cards stay hidden.
 */
export default function useIntersectionObserver({
  threshold = 0,
  root = null,
  rootMargin = "0px",
  freezeOnceVisible = false,
} = {}) {
  // The element we observe. A callback ref (setNode) re-runs the effect
  // when the element mounts, unmounts or changes.
  const [node, setNode] = useState(null);
  const [entry, setEntry] = useState(null);

  const isIntersecting = Boolean(entry && entry.isIntersecting);

  // TODO 1: build a stable key for `threshold` (it can be an array).
  // Hint: Array.isArray(threshold) ? threshold.join(",") : String(threshold)

  useEffect(() => {
    // TODO 2: stop early if there is no node, or IntersectionObserver is undefined,
    // or (freezeOnceVisible && isIntersecting) already happened.

    // TODO 3: create the observer:
    //   const observer = new IntersectionObserver(([first]) => setEntry(first), { threshold, root, rootMargin });
    //   observer.observe(node);

    // TODO 4: return a cleanup that calls observer.disconnect().
  }, [node /* TODO: add the other dependencies */]);

  return { ref: setNode, isIntersecting, entry };
}
