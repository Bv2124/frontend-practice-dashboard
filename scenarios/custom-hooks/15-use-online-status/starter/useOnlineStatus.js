import { useEffect, useState } from "react";

/**
 * useOnlineStatus() -> boolean
 *
 * true when the browser is online, false when it is offline.
 * Right now it always says "online", so the offline banner never shows.
 */
export default function useOnlineStatus() {
  // TODO 1: read the real initial value.
  // Hint: typeof navigator === "undefined" ? true : navigator.onLine
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    // TODO 2: define handleOnline and handleOffline and add them to `window`
    // with addEventListener("online" / "offline", ...).

    // TODO 3: return a cleanup that removes both listeners.
  }, []);

  return isOnline;
}
