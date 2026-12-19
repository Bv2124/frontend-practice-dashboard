/**
 * WHAT:  PUT /api/notes/:id (edit) and DELETE /api/notes/:id (remove).
 * WHY:   Standard dynamic route handlers with 404 handling.
 */
import { deleteNote, updateNote } from "../../../../lib/notes-store";

export const dynamic = "force-dynamic";

export async function PUT(req, { params }) {
  const { id } = await params; // params is a Promise in recent Next.js versions
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (body?.title !== undefined && (typeof body.title !== "string" || !body.title.trim())) {
    return Response.json({ error: "title must be a non-empty string" }, { status: 400 });
  }
  const note = await updateNote(id, body ?? {});
  return note ? Response.json(note) : Response.json({ error: "Note not found" }, { status: 404 });
}

export async function DELETE(_req, { params }) {
  const { id } = await params;
  const ok = await deleteNote(id);
  return ok ? new Response(null, { status: 204 }) : Response.json({ error: "Note not found" }, { status: 404 });
}
