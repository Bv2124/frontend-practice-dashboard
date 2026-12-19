/**
 * WHAT:  useAsync(asyncFunction, { immediate }) runs an async function and
 *        exposes { status, data, error, isLoading, execute }.
 * WHY:   Every data-fetching screen needs this. Interviewers use it to check
 *        stale closures, race conditions and cleanup in one small hook.
 * HOW:
 *   1. One state object holds status/data/error, so they can never disagree.
 *   2. The latest asyncFunction lives in a ref, so `execute` has a stable identity.
 *   3. Each call gets an id; only the LATEST call may write state (race safe).
 *   4. A mounted ref blocks writes after unmount.
 *   5. With `immediate`, an effect runs execute() once on mount.
 * EDGE CASES: overlapping calls, unmount mid request, rejected promise,
 *             inline function props, StrictMode double effect.
 */
import { useCallback, useEffect, useRef, useState } from "react";

export default function useAsync(asyncFunction, { immediate = true } = {}) {
  // STEP 1: a tiny state machine in ONE object.
  // COMMON MISTAKE: separate `loading`, `error` and `data` states that can
  // disagree (loading=true AND error set). One object avoids impossible states.
  const [state, setState] = useState({
    status: immediate ? "pending" : "idle",
    data: null,
    error: null,
  });

  const savedFunction = useRef(asyncFunction);
  const callIdRef = useRef(0);
  const mountedRef = useRef(true);

  // STEP 2: remember the newest function without changing execute's identity.
  // COMMON MISTAKE: putting asyncFunction in useCallback deps. Callers pass
  // inline arrows, so execute would change every render and an effect that
  // depends on it would loop forever.
  useEffect(() => {
    savedFunction.current = asyncFunction;
  }, [asyncFunction]);

  // STEP 3: track whether the component is still mounted.
  // We set it to true INSIDE the effect so StrictMode (mount, unmount, mount)
  // ends up with true.
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // STEP 4: execute = the imperative "go" button.
  const execute = useCallback(async (...args) => {
    // Give this call a ticket number. The newest ticket wins.
    // INTERVIEW TIP: this is the "latest request wins" pattern. A slow
    // response for an old request must never overwrite a newer one.
    const callId = ++callIdRef.current;

    // Keep the previous data (no flicker) but clear the old error.
    setState((prev) => ({ status: "pending", data: prev.data, error: null }));

    try {
      const data = await savedFunction.current(...args);
      if (mountedRef.current && callId === callIdRef.current) {
        setState({ status: "success", data, error: null });
      }
      return data;
    } catch (error) {
      if (mountedRef.current && callId === callIdRef.current) {
        setState({ status: "error", data: null, error });
      }
      // We store the error in state instead of re-throwing, so callers
      // do not need their own try/catch around execute().
      return undefined;
    }
  }, []);

  // STEP 5: run once on mount when `immediate` is true.
  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [immediate, execute]);

  return { ...state, execute, isLoading: state.status === "pending" };
}
