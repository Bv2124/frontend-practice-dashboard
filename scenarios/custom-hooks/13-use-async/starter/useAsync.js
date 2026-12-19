import { useCallback, useEffect, useRef, useState } from "react";

/**
 * useAsync(asyncFunction, { immediate = true })
 *   -> { execute, status, data, error, isLoading }
 *
 * status: "idle" | "pending" | "success" | "error".
 * Right now execute() does nothing, so the demo stays on "idle".
 */
export default function useAsync(asyncFunction, { immediate = true } = {}) {
  const [state, setState] = useState({
    status: immediate ? "pending" : "idle",
    data: null,
    error: null,
  });

  const savedFunction = useRef(asyncFunction);
  const callIdRef = useRef(0);
  const mountedRef = useRef(true);

  // TODO 1: keep the newest asyncFunction in savedFunction.current (useEffect on [asyncFunction]).

  // TODO 2: set mountedRef.current = true in an effect, and false in its cleanup.

  // TODO 3: implement execute(...args) with useCallback and an empty deps array.
  // - const callId = ++callIdRef.current;
  // - setState to pending (keep the old data, clear the error).
  // - await savedFunction.current(...args) inside try/catch.
  // - On success/failure, ONLY call setState when mountedRef.current is true
  //   AND callId === callIdRef.current (otherwise the result is stale).
  // - Return the data on success, undefined on failure.
  const execute = useCallback(async (...args) => {
    return undefined;
  }, []);

  // TODO 4: when `immediate` is true, call execute() once on mount (useEffect on [immediate, execute]).

  return { ...state, execute, isLoading: state.status === "pending" };
}
