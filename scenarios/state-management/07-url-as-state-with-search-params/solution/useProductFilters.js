/**
 * WHAT:  A hook that keeps product list filters (search, category, sort, page) in the URL.
 * WHY:   "Make the filters survive a refresh and be shareable" is a common interview task.
 *        It tests URL state, parsing and validation, and history behaviour.
 * HOW:
 *   1. useSearchParams reads and writes the query string.
 *   2. Every value is parsed and validated, so a hand typed URL can never break the page.
 *   3. One update() helper copies the existing params, applies the change, removes defaults
 *      and resets the page when a filter changes.
 *   4. The UI is derived from the URL. There is NO useState copy of the filters.
 * EDGE CASES: unknown category, page=abc or page=-3, page beyond the last page (clamped by
 *             getProducts), empty search, typing fast (replace instead of push).
 */
import { useSearchParams } from "react-router-dom";
import { CATEGORIES } from "./data";

export const DEFAULTS = { q: "", category: "all", sort: "asc", page: 1 };

export function useProductFilters() {
  // STEP 1: the URL is the state. Analogy: the coordinates written on a card you can share.
  const [params, setParams] = useSearchParams();

  // STEP 2: read and validate. Everything in the URL is a string or null, and users can type anything.
  // COMMON MISTAKE: trusting params. ?page=abc would give NaN and break the pager.
  const category = params.get("category");
  const sort = params.get("sort");
  const page = Number.parseInt(params.get("page") ?? "", 10);
  const filters = {
    q: params.get("q") ?? DEFAULTS.q,
    category: CATEGORIES.includes(category) ? category : DEFAULTS.category,
    sort: sort === "desc" ? "desc" : DEFAULTS.sort,
    page: Number.isInteger(page) && page > 0 ? page : DEFAULTS.page,
  };

  // STEP 3: one helper for all updates.
  // `changes` is a partial object like { category: "games" }.
  function update(changes, options) {
    // COMMON MISTAKE: setParams({ category }) would wipe every other param.
    // The callback form gives us the previous params so we can keep them.
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      for (const [key, value] of Object.entries(changes)) {
        // Remove defaults to keep URLs short: a clean view has a clean URL.
        if (value === DEFAULTS[key]) next.delete(key);
        else next.set(key, String(value));
      }
      // Changing a filter makes the old page number meaningless, so reset it.
      if (!("page" in changes)) next.delete("page");
      return next;
    }, options);
  }

  // STEP 4: the public API.
  // INTERVIEW TIP: replace = overwrite the current history entry (typing).
  // push (the default) = a new entry, so the Back button goes to the previous view.
  return {
    filters,
    setQuery: (q) => update({ q }, { replace: true }),
    setCategory: (value) => update({ category: value }),
    setSort: (value) => update({ sort: value }),
    setPage: (value) => update({ page: value }),
    clear: () => setParams({}),
  };
}
