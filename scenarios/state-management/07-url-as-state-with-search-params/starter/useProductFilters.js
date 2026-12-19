import { useSearchParams } from "react-router-dom";
import { CATEGORIES } from "./data";

export const DEFAULTS = { q: "", category: "all", sort: "asc", page: 1 };

export function useProductFilters() {
  const [params, setParams] = useSearchParams();

  // TODO: read AND validate every param.
  //  - q: params.get("q") ?? ""
  //  - category: only values in CATEGORIES, otherwise "all"
  //  - sort: "desc" or else "asc"
  //  - page: a positive integer, otherwise 1 (parseInt may give NaN)
  const filters = { q: params.get("q") ?? "", category: "all", sort: "asc", page: 1 };

  // TODO: one update helper that copies the current params, applies `changes`,
  // removes keys equal to their DEFAULTS, and calls setParams(next, { replace }).
  // Remember: when anything except `page` changes, delete the page param too.
  function update(changes, options) {
    console.log("update", changes, options, setParams);
  }

  return {
    filters,
    setQuery: (q) => update({ q }, { replace: true }),
    setCategory: (category) => update({ category }),
    setSort: (sort) => update({ sort }),
    setPage: (page) => update({ page }),
    clear: () => setParams({}),
  };
}
