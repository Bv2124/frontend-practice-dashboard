/**
 * WHAT:  GET /api/products?q=&category=&sort=&maxPrice=  (search, filter and sort).
 * WHY:   Filtering on the server keeps the browser light and works for any catalogue size.
 * HOW:   Read the query string, check each value, call searchProducts(), return JSON.
 * EDGE CASES: unknown category or sort answers 400 (not an empty list), so typos are visible.
 */
import { CATEGORIES, SORTS, searchProducts } from "../../../lib/products";

export const dynamic = "force-dynamic";

export async function GET(req) {
  // STEP 1: read the query string. searchParams.get returns null when a key is missing.
  const params = req.nextUrl.searchParams;
  const q = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const sort = params.get("sort") ?? "relevance";
  const maxPriceText = params.get("maxPrice");

  // STEP 2: validate. INTERVIEW TIP: never trust query strings, they are user input.
  if (category && !CATEGORIES.includes(category)) {
    return Response.json({ error: `category must be one of: ${CATEGORIES.join(", ")}` }, { status: 400 });
  }
  if (!SORTS.includes(sort)) {
    return Response.json({ error: `sort must be one of: ${SORTS.join(", ")}` }, { status: 400 });
  }
  const maxPrice = maxPriceText === null || maxPriceText === "" ? undefined : Number(maxPriceText);
  if (maxPrice !== undefined && (!Number.isFinite(maxPrice) || maxPrice < 0)) {
    return Response.json({ error: "maxPrice must be a positive number" }, { status: 400 });
  }

  // STEP 3: run the query and return the list plus a count the UI can show.
  const products = searchProducts({ q, category, sort, maxPrice });
  return Response.json({ products, total: products.length, categories: CATEGORIES });
}
