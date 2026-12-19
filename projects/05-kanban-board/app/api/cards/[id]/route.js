/**
 * WHAT:  PATCH /api/cards/:id (rename or move a card) and DELETE /api/cards/:id.
 * WHY:   "Move a card" is just a PATCH with a new column and an index. That is the heart of a Kanban API.
 * HOW:   Validate the patch, call the store, 404 when the card does not exist.
 */
import { deleteCard, isColumn, updateCard } from "../../../../lib/board-store";

export const dynamic = "force-dynamic";

export async function PATCH(req, { params }) {
  const { id } = await params; // params is a Promise in recent Next.js versions
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (body?.column !== undefined && !isColumn(body.column)) return Response.json({ error: "unknown column" }, { status: 400 });
  if (body?.index !== undefined && !Number.isInteger(body.index)) return Response.json({ error: "index must be an integer" }, { status: 400 });
  if (body?.title !== undefined && (typeof body.title !== "string" || !body.title.trim())) {
    return Response.json({ error: "title must be a non-empty string" }, { status: 400 });
  }
  const card = await updateCard(id, body ?? {});
  return card ? Response.json(card) : Response.json({ error: "Card not found" }, { status: 404 });
}

export async function DELETE(_req, { params }) {
  const { id } = await params;
  const ok = await deleteCard(id);
  return ok ? new Response(null, { status: 204 }) : Response.json({ error: "Card not found" }, { status: 404 });
}
