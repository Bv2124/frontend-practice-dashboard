/**
 * WHAT:  GET /api/notes?q=text&tag=react (search + filter) and POST /api/notes (create).
 * WHY:   Searching on the server keeps the browser light and shows query-string handling.
 * HOW:   Read the query string with `new URL(req.url).searchParams`, validate bodies, return honest status codes.
 */
import { addNote, searchNotes } from "../../../lib/notes-store";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  return Response.json(await searchNotes(searchParams.get("q") ?? "", searchParams.get("tag") ?? ""));
}

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  if (!title) return Response.json({ error: "title is required" }, { status: 400 });
  if (title.length > 100) return Response.json({ error: "title is too long (max 100)" }, { status: 400 });
  const text = typeof body?.body === "string" ? body.body : "";
  return Response.json(await addNote({ title, body: text, tags: body?.tags }), { status: 201 });
}
