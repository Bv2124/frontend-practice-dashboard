/**
 * useOnClickOutside(ref, handler)
 *
 * Calls handler(event) when a mousedown or touchstart happens outside ref.current.
 */
export function useOnClickOutside(ref, handler) {
  // TODO: add a useEffect (import it from "react") that depends on [ref].
  // Hint: const listener = (event) => {
  //         if (!ref.current || ref.current.contains(event.target)) return; // inside: ignore
  //         handler(event);
  //       };
  // Hint: document.addEventListener("mousedown", listener) and "touchstart".
  // Hint: return a cleanup that removes both listeners.

  // TODO: avoid re-subscribing on every render by storing the latest handler in a ref.
}
