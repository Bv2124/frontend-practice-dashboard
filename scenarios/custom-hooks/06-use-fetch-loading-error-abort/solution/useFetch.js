/**
 * WHAT:  useFetch, a hook that loads data and exposes { data, loading, error, refetch }.
 * WHY:   The most common custom hook question. It covers async effects, cleanup,
 *        AbortController, race conditions and the three UI states (loading, error, data).
 * HOW:
 *   1. One state object holds data, error and loading.
 *   2. An effect keyed on [url, reloadCount] starts the request with an AbortController.
 *   3. The effect cleanup aborts the request (url change or unmount).
 *   4. The catch ignores AbortError, because that is an expected cancellation.
 *   5. refetch bumps a counter, which re-runs the effect.
 * EDGE CASES: null url, fast url changes (race), unmount while loading, server error, StrictMode.
 */
import { useCallback, useEffect, useState } from "react";
// In a real app this would just be the global fetch:
//   fetch(url, { signal }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
import { fakeFetch } from "./fakeApi";

export function useFetch(url) {
  // STEP 1: one object, so data, loading and error can never disagree with each other.
  // Start with loading true when we already have a url, so the first paint shows "loading".
  const [state, setState] = useState({ data: null, error: null, loading: Boolean(url) });

  // Changing this number re-runs the effect: that is how refetch works.
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    // STEP 2: nothing to load.
    if (!url) {
      setState({ data: null, error: null, loading: false });
      return undefined;
    }

    // STEP 3: every run of the effect owns a controller. Analogy: a cancel button
    // for exactly this order.
    const controller = new AbortController();
    setState({ data: null, error: null, loading: true });

    fakeFetch(url, { signal: controller.signal })
      .then((data) => {
        setState({ data, error: null, loading: false });
      })
      .catch((error) => {
        // STEP 4: an abort is not a failure. We aborted on purpose (url changed or unmount).
        // COMMON MISTAKE: showing "AbortError" in the UI, or setting state after unmount.
        if (error.name === "AbortError") return;
        setState({ data: null, error, loading: false });
      });

    // STEP 5: cleanup. Runs when url/reloadCount change and on unmount.
    // INTERVIEW TIP: this is what prevents the race condition where a slow
    // response for the OLD url overwrites the response for the NEW url.
    // In StrictMode you will see: start, abort, start. That is expected.
    return () => controller.abort();
  }, [url, reloadCount]);

  // STEP 6: stable refetch so consumers can pass it around or list it in dependencies.
  const refetch = useCallback(() => setReloadCount((n) => n + 1), []);

  return { ...state, refetch };
}
