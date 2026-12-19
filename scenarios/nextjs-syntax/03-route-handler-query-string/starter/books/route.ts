import type { NextRequest } from "next/server";

// File convention: app/api/books/route.ts  ->  /api/books?q=react&limit=2
const books = [
  "JavaScript: The Good Parts",
  "Eloquent JavaScript",
  "React Up and Running",
  "Learning React",
  "TypeScript Handbook",
];

const DEFAULT_LIMIT = 3;

// GET /api/books?q=...&limit=...
export async function GET(req: NextRequest) {
  // TODO: read the params:  const { searchParams } = req.nextUrl;
  // TODO: q = searchParams.get("q") ?? ""        (a missing key gives null)
  // TODO: limit = Number(searchParams.get("limit")); if it is NaN or below 1, use DEFAULT_LIMIT.
  // TODO: keep books whose title includes q (ignore upper/lower case), then .slice(0, limit).
  // TODO: return { q, limit, count: results.length, results } as JSON.
  void req;
  void books;
  void DEFAULT_LIMIT;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}
