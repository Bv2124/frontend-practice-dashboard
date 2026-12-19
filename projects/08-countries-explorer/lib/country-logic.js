/**
 * WHAT:  A pure function that searches, filters, sorts and paginates a list of countries.
 * WHY:   "Search + pagination" is where off-by-one errors and "page 5 of 3" bugs live. One pure function with
 *        clear rules is easy to explain, easy to test, and used by the API route.
 * HOW:
 *   1. Filter by region (exact) and by text (name, capital or code contains the text, case insensitive).
 *   2. Sort by the chosen field (name, population or area).
 *   3. Work out totalPages and CLAMP the requested page into 1..totalPages.
 *   4. slice((page - 1) * pageSize, page * pageSize) is the page. Return the items plus the paging numbers.
 * EDGE CASES: no results (totalPages 1, empty items), page 0 or 999, pageSize 0 or huge, odd query characters.
 * COMPLEXITY: O(n log n) because of the sort. Fine for hundreds of rows; a database would do it with LIMIT / OFFSET.
 */
export const REGIONS = ["Africa", "Americas", "Asia", "Europe", "Oceania"];
export const SORTS = { name: "Name", population: "Population (high to low)", area: "Area (large to small)" };
export const MAX_PAGE_SIZE = 50;

export function queryCountries(list, { q = "", region = "", sort = "name", page = 1, pageSize = 10 } = {}) {
  // STEP 1: filter.
  const text = q.trim().toLowerCase();
  let rows = list.filter((c) => {
    if (region && c.region !== region) return false;
    if (!text) return true;
    return c.name.toLowerCase().includes(text) || c.capital.toLowerCase().includes(text) || c.code.toLowerCase() === text;
  });

  // STEP 2: sort a COPY. COMMON MISTAKE: sort() changes the array in place, here that would be the shared list.
  rows = [...rows];
  if (sort === "population") rows.sort((a, b) => b.population - a.population || a.name.localeCompare(b.name));
  else if (sort === "area") rows.sort((a, b) => b.area - a.area || a.name.localeCompare(b.name));
  else rows.sort((a, b) => a.name.localeCompare(b.name));

  // STEP 3: clamp the numbers so bad input can never produce a negative slice.
  const size = Math.min(MAX_PAGE_SIZE, Math.max(1, Math.floor(Number(pageSize)) || 10));
  const totalPages = Math.max(1, Math.ceil(rows.length / size));
  const current = Math.min(totalPages, Math.max(1, Math.floor(Number(page)) || 1));

  // STEP 4: the slice. Page 1 is rows 0..size-1, page 2 is size..2*size-1, and so on.
  const start = (current - 1) * size;
  return { items: rows.slice(start, start + size), total: rows.length, page: current, pageSize: size, totalPages };
}
