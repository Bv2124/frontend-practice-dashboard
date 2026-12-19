import { useCallback, useEffect, useState } from "react";
import { fakeFetch } from "./fakeApi";

// TODO 1: describe the state as a discriminated union called FetchState<T>
// with three variants tagged by `status`: "loading", "success" (has data: T) and "error" (has error: string).

// TODO 2: make the hook generic: useFetch<T>(url: string), and replace the `any` types below
// with FetchState<T>. The return type should be FetchState<T> & { refetch: () => void }.
export function useFetch(url: string): any {
  const [state, setState] = useState<any>({ status: "loading" });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    // TODO 3: add an `ignore` flag and flip it in the cleanup so a stale response is dropped.
    setState({ status: "loading" });

    fakeFetch<any>(url).then(
      (data) => setState({ status: "success", data }),
      // TODO 4: `err` is unknown in strict code. Convert it to a string safely (instanceof Error).
      (err: any) => setState({ status: "error", error: err.message }),
    );
  }, [url, reloadKey]);

  const refetch = useCallback(() => setReloadKey((k) => k + 1), []);
  return { ...state, refetch };
}
