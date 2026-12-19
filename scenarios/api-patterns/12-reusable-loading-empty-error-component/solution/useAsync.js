import { useCallback, useEffect, useState } from "react";

// Runs an async function and tracks { status, data, error }.
// `reload()` runs it again (used by the Retry button).
export function useAsync(asyncFn) {
  const [state, setState] = useState({ status: "loading", data: null, error: null });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false; // drop results of an outdated run (unmount, StrictMode, retry)
    setState({ status: "loading", data: null, error: null });
    asyncFn().then(
      (data) => !ignore && setState({ status: "success", data, error: null }),
      (error) => !ignore && setState({ status: "error", data: null, error })
    );
    return () => {
      ignore = true;
    };
  }, [asyncFn, reloadKey]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);
  return { ...state, reload };
}
