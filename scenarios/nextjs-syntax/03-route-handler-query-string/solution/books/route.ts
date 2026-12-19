/**
 * WHAT:  GET /api/books?q=...&limit=... filters a list and parses a number from the query string.
 * WHY:   Search and pagination endpoints are everywhere; interviewers check you know
 *        `req.nextUrl.searchParams` and that query values are always strings.
 * HOW:
 *   1. Type the request as NextRequest so `req.nextUrl` exists.
 *   2. Read `q` (text) and `limit` (number) from `searchParams`.
 *   3. Fall back to defaults when a value is missing or invalid.
 *   4. Filter, slice, return JSON.
 * EDGE CASES: no query at all, `?limit=abc`, `?limit=0`, upper case search text.
 */
import type { NextRequest } from "next/server";

const books = [
  "JavaScript: The Good Parts",
  "Eloquent JavaScript",
  "React Up and Running",
  "Learning React",
  "TypeScript Handbook",
];

const DEFAULT_LIMIT = 3;

export async function GET(req: NextRequest) {
  // STEP 1: `nextUrl` is NextRequest's parsed URL; `searchParams` is a standard URLSearchParams.
  const { searchParams } = req.nextUrl;

  // STEP 2: `.get()` returns `string | null`. `?? ""` turns "missing" into an empty search.
  const q = searchParams.get("q") ?? "";

  // STEP 3: query values are strings. Convert, then guard against NaN and silly values.
  // COMMON MISTAKE: `Number("abc")` is NaN, and `books.slice(0, NaN)` returns an empty list.
  const parsed = Number(searchParams.get("limit"));
  const limit = Number.isNaN(parsed) || parsed < 1 ? DEFAULT_LIMIT : Math.floor(parsed);
  // Note: Number(null) is 0 (a missing key), and 0 is below 1, so it also uses the default.

  // STEP 4: case-insensitive filter, then cap the size. An empty `q` matches every title.
  // INTERVIEW TIP: filter first, slice second, otherwise you cap before searching.
  const needle = q.toLowerCase();
  const results = books.filter((title) => title.toLowerCase().includes(needle)).slice(0, limit);

  return Response.json({ q, limit, count: results.length, results });
}
