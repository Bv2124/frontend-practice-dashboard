import type { NextRequest } from "next/server";
import { books } from "../db";

// GET /api/books?q=&genre=&sort=&order=&page=&limit=
export async function GET(req: NextRequest) {
  // TODO: read the params with req.nextUrl.searchParams (get() returns string | null).
  // TODO: validate page (integer >= 1), limit (integer 1..10), sort (id|title|year), order (asc|desc).
  //       Invalid -> 400 { error: "..." } naming the param.
  // TODO: filter by q (title or author, case insensitive) and genre, THEN sort, THEN count total,
  //       THEN slice the page: items.slice((page - 1) * limit, page * limit).
  // TODO: return { data, page, limit, total, totalPages, hasNext } with status 200.
  void req;
  void books;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}
