import { useState } from "react";
import { fakeFetch } from "./fakeApi";

/**
 * useFetch(url) -> { data, loading, error, refetch }
 *
 * url null or "" means "do nothing".
 * Aborts the request when url changes or the component unmounts.
 */
export function useFetch(url) {
  const [state, setState] = useState({ data: null, error: null, loading: false });

  // TODO: add a `reloadCount` state, used to re-run the effect from refetch().

  // TODO: add a useEffect (import it) that depends on [url, reloadCount]:
  //   1. if !url -> set { data: null, error: null, loading: false } and return
  //   2. const controller = new AbortController()
  //   3. set { data: null, error: null, loading: true }
  //   4. fakeFetch(url, { signal: controller.signal })
  //        .then(data => ...)  .catch(error => ...)   // ignore error.name === "AbortError"
  //   5. return () => controller.abort()

  // TODO: refetch should bump reloadCount (wrap in useCallback so it is stable).
  const refetch = () => {};

  // Reference to keep the import used until you implement the effect.
  void fakeFetch;

  return { ...state, refetch };
}
