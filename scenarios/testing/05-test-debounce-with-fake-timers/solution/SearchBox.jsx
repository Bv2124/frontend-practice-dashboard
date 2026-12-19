import { useEffect, useMemo } from "react";
import { debounce } from "./debounce";

// A search input that tells its parent what was typed, but only after the user pauses.
export default function SearchBox({ onSearch, delay = 300 }) {
  // useMemo keeps ONE debounced function between renders (a new one would lose the pending timer).
  const debouncedSearch = useMemo(() => debounce(onSearch, delay), [onSearch, delay]);

  // Cancel a pending call when the component unmounts or the function is replaced.
  useEffect(() => () => debouncedSearch.cancel(), [debouncedSearch]);

  return <input type="search" aria-label="Search" onChange={(event) => debouncedSearch(event.target.value)} />;
}
