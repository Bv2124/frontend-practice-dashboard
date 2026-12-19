/**
 * WHAT:  useOnlineStatus() returns true while the browser is online and
 *        re-renders the component when the connection changes.
 * WHY:   A short, classic hook. It checks that you can subscribe to a browser
 *        event, clean up, and stay safe on the server.
 * HOW:
 *   1. Start from navigator.onLine (guarded for the server).
 *   2. In an effect, listen to the window "online" and "offline" events.
 *   3. Each event updates state, which re-renders every component using the hook.
 *   4. The cleanup removes both listeners.
 * EDGE CASES: no navigator (SSR), unmount, onLine true but no real internet,
 *             hydration mismatch between server (true) and an offline client.
 */
import { useEffect, useState } from "react";

export default function useOnlineStatus() {
  // STEP 1: lazy initial value.
  // COMMON MISTAKE: reading `navigator` without the typeof check crashes on the server.
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator === "undefined" ? true : navigator.onLine
  );

  useEffect(() => {
    // STEP 2: handlers live INSIDE the effect, so add and remove use the same references.
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // STEP 3: stay in sync in case the status changed between render and effect.
    setIsOnline(navigator.onLine);

    // STEP 4: cleanup.
    // COMMON MISTAKE: forgetting this leaks two listeners every time a component mounts.
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // INTERVIEW TIP: say that `true` only means "a network exists", not "the
  // internet works". Mention useSyncExternalStore as the modern alternative.
  return isOnline;
}
