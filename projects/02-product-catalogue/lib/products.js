/**
 * WHAT:  The product "database" (a fixed list in memory) and the search / filter / sort logic.
 * WHY:   Interviewers want to see the query logic kept in ONE pure function, on the server,
 *        so the API route stays thin and the logic is easy to test.
 * HOW:
 *   1. PRODUCTS is a plain array. Prices are stored in cents (integers) to avoid 0.1 + 0.2 bugs.
 *   2. searchProducts() applies text search, category, price cap, then sorting.
 *   3. It never changes PRODUCTS: filter() and [...copy].sort() give new arrays.
 * EDGE CASES: empty query, unknown category, bad sort value, price cap that is not a number.
 * COMPLEXITY: O(n) filter plus O(n log n) sort. Fine for hundreds of items; use a DB index for more.
 */

export const PRODUCTS = [
  { id: "p1", name: "Wireless Mouse", category: "electronics", priceCents: 2499, description: "Quiet clicks, 12 month battery." },
  { id: "p2", name: "Mechanical Keyboard", category: "electronics", priceCents: 8999, description: "Hot-swappable switches, tenkeyless." },
  { id: "p3", name: "USB-C Hub", category: "electronics", priceCents: 3999, description: "HDMI, two USB-A ports and an SD slot." },
  { id: "p4", name: "Noise Cancelling Headphones", category: "electronics", priceCents: 15999, description: "30 hours of playback." },
  { id: "p5", name: "Ceramic Coffee Mug", category: "kitchen", priceCents: 1299, description: "350 ml, dishwasher safe." },
  { id: "p6", name: "Pour Over Coffee Set", category: "kitchen", priceCents: 4599, description: "Glass dripper, filter papers and a server." },
  { id: "p7", name: "Chef Knife", category: "kitchen", priceCents: 6999, description: "20 cm stainless steel blade." },
  { id: "p8", name: "Cotton T-Shirt", category: "clothing", priceCents: 1999, description: "Soft, pre-washed, unisex fit." },
  { id: "p9", name: "Wool Beanie", category: "clothing", priceCents: 1799, description: "Keeps your ears warm." },
  { id: "p10", name: "Running Shoes", category: "clothing", priceCents: 11999, description: "Light and breathable." },
  { id: "p11", name: "JavaScript Handbook", category: "books", priceCents: 2999, description: "Closures, promises and the event loop." },
  { id: "p12", name: "React Patterns", category: "books", priceCents: 3499, description: "Hooks, composition and performance." },
];

export const CATEGORIES = ["electronics", "kitchen", "clothing", "books"];
export const SORTS = ["relevance", "price-asc", "price-desc", "name"];

export function findProduct(id) {
  return PRODUCTS.find((p) => p.id === id) ?? null;
}

/**
 * @param {{ q?: string, category?: string, sort?: string, maxPrice?: number }} options
 */
export function searchProducts({ q = "", category = "", sort = "relevance", maxPrice } = {}) {
  // STEP 1: normalise the text once. Search is case-insensitive and ignores extra spaces.
  const needle = q.trim().toLowerCase();

  // STEP 2: filter. Each rule only removes items, so the order of rules does not matter.
  let result = PRODUCTS.filter((p) => {
    if (category && p.category !== category) return false;
    if (Number.isFinite(maxPrice) && p.priceCents > maxPrice * 100) return false;
    if (needle && !`${p.name} ${p.description}`.toLowerCase().includes(needle)) return false;
    return true;
  });

  // STEP 3: sort a COPY. COMMON MISTAKE: sort() changes the array in place.
  if (sort === "price-asc") result = [...result].sort((a, b) => a.priceCents - b.priceCents);
  else if (sort === "price-desc") result = [...result].sort((a, b) => b.priceCents - a.priceCents);
  else if (sort === "name") result = [...result].sort((a, b) => a.name.localeCompare(b.name));
  // "relevance" keeps the catalogue order, which is good enough for a demo.

  return result;
}
