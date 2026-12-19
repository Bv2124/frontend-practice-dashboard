/**
 * WHAT:  A list endpoint with search (q), filter (genre), sorting and pagination.
 * WHY:   Every real app has a list screen. Interviewers check that you validate query
 *        params and do filter -> sort -> total -> slice in the right order.
 * HOW:
 *   1. Read req.nextUrl.searchParams and apply defaults.
 *   2. Validate numbers and whitelist the sort fields (400 on bad input).
 *   3. Filter by q and genre, then sort a copy.
 *   4. Count the total, then slice the requested page.
 *   5. Return the page plus metadata (page, limit, total, totalPages, hasNext).
 * EDGE CASES: page past the end, no matches, limit=0, limit=abc, unknown sort field.
 */
import type { NextRequest } from "next/server";
import { books, type Book } from "../db";

const SORT_FIELDS = ["id", "title", "year"] as const;
const MAX_LIMIT = 10;

const bad = (error: string) => Response.json({ error }, { status: 400 });

// Converts a query value to an integer. Returns null when it is not a whole number.
// COMMON MISTAKE: Number(null) is 0 and Number("abc") is NaN, so convert only a real string.
function toInt(value: string | null, fallback: number): number | null {
  if (value === null) return fallback;
  if (value.trim() === "") return null;
  const n = Number(value);
  return Number.isInteger(n) ? n : null;
}

export async function GET(req: NextRequest) {
  // STEP 1: read the raw params. get() returns string | null (null when absent).
  const sp = req.nextUrl.searchParams;
  const q = (sp.get("q") ?? "").trim().toLowerCase();
  const genre = sp.get("genre");
  const sort = sp.get("sort") ?? "id";
  const order = sp.get("order") ?? "asc";

  // STEP 2: validate. A bad value is the client's mistake, so 400 and name the param.
  const page = toInt(sp.get("page"), 1);
  const limit = toInt(sp.get("limit"), 5);
  if (page === null || page < 1) return bad("page must be an integer >= 1");
  if (limit === null || limit < 1 || limit > MAX_LIMIT) {
    return bad(`limit must be an integer from 1 to ${MAX_LIMIT}`);
  }
  // INTERVIEW TIP: whitelist sort fields. Never use a raw query value as a property name.
  if (!SORT_FIELDS.includes(sort as (typeof SORT_FIELDS)[number])) {
    return bad(`sort must be one of ${SORT_FIELDS.join(", ")}`);
  }
  if (order !== "asc" && order !== "desc") return bad("order must be asc or desc");

  // STEP 3: filter first. filter() returns a new array, so sorting it will not mutate the db.
  const matches = books.filter((b) => {
    const text = `${b.title} ${b.author}`.toLowerCase();
    return (!q || text.includes(q)) && (!genre || b.genre === genre);
  });

  // STEP 4: sort the copy. Strings use localeCompare, numbers use subtraction.
  const key = sort as (typeof SORT_FIELDS)[number];
  const direction = order === "asc" ? 1 : -1;
  matches.sort((a: Book, b: Book) => {
    const x = a[key];
    const y = b[key];
    const result = typeof x === "string" && typeof y === "string" ? x.localeCompare(y) : Number(x) - Number(y);
    return result * direction;
  });

  // STEP 5: count the total BEFORE slicing, then take the requested page.
  // COMMON MISTAKE: paginating first, which makes total and totalPages wrong.
  const total = matches.length;
  const totalPages = Math.ceil(total / limit);
  const data = matches.slice((page - 1) * limit, page * limit);

  // A page past the end is an empty list with 200, not a 404.
  return Response.json({ data, page, limit, total, totalPages, hasNext: page < totalPages });
}
