/**
 * WHAT:  `useFetch<T>(url)`: a generic hook that loads JSON and returns a typed state.
 * WHY:   "Type a custom data-fetching hook" tests generics, unions, effects and races in one go.
 * HOW:
 *   1. Describe the state as a discriminated union (`status` is the tag).
 *   2. Make the hook generic in T, the type of the data.
 *   3. Run the request in an effect with an `ignore` flag in the cleanup.
 *   4. Return the state plus a `refetch` function.
 * EDGE CASES: url changes mid-request (race), rejected promise (unknown error),
 *             component unmounts before the response arrives.
 */
import { useCallback, useEffect, useState } from "react";
import { fakeFetch } from "./fakeApi";

// STEP 1: a discriminated union. Only the success variant has `data`, only error has `error`.
// Analogy: a traffic light. It shows exactly one colour at a time, never red and green together.
export type FetchState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

// STEP 2: <T> is chosen by the caller. The return type reuses T inside FetchState<T>.
export function useFetch<T>(url: string): FetchState<T> & { refetch: () => void } {
  const [state, setState] = useState<FetchState<T>>({ status: "loading" });
  // Changing this number re-runs the effect: a cheap way to implement refetch.
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    // STEP 3: the ignore flag. If the url changes (or we unmount) before the answer arrives,
    // the cleanup flips it and the late answer is thrown away.
    // COMMON MISTAKE: no cleanup. A slow response for the OLD url then overwrites the new one.
    let ignore = false;
    setState({ status: "loading" });

    fakeFetch<T>(url).then(
      (data) => {
        if (!ignore) setState({ status: "success", data });
      },
      // INTERVIEW TIP: in strict mode a rejection reason is `unknown`. Narrow before using it.
      (err: unknown) => {
        if (!ignore) {
          setState({ status: "error", error: err instanceof Error ? err.message : String(err) });
        }
      },
    );

    return () => {
      ignore = true;
    };
  }, [url, reloadKey]);

  // STEP 4: stable function identity so consumers can put it in dependency arrays.
  const refetch = useCallback(() => setReloadKey((k) => k + 1), []);

  // Spreading a union gives a union of object types, so narrowing on `status` still works.
  return { ...state, refetch };
}
