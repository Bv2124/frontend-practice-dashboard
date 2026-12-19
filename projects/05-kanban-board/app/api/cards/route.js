/**
 * WHAT:  GET /api/cards (all columns and cards) and POST /api/cards (create a card).
 * WHY:   The board is loaded in one request, so the UI can render every column at once.
 * HOW:   Validate input, call the store, answer with the right status code.
 */
import { COLUMNS, addCard, isColumn, listCards } from "../../../lib/board-store";

export const dynamic = "force-dynamic"; // never cache: the board changes all the time

export async function GET() {
  return Response.json({ columns: COLUMNS, cards: await listCards() });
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
  if (title.length > 120) return Response.json({ error: "title is too long (max 120)" }, { status: 400 });
  const column = body?.column ?? "todo";
  if (!isColumn(column)) return Response.json({ error: "unknown column" }, { status: 400 });
  return Response.json(await addCard(title, column), { status: 201 });
}
