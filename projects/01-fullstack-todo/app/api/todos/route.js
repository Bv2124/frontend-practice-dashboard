/**
 * WHAT:  GET /api/todos (list) and POST /api/todos (create).
 * WHY:   The "API" half of a full-stack todo app.
 * HOW:   Validate input, call the store, answer with the right status code.
 */
import { addTodo, listTodos } from "../../../lib/todos-store";

export const dynamic = "force-dynamic"; // never cache: data changes all the time

export async function GET() {
  return Response.json(await listTodos());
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
  return Response.json(await addTodo(title), { status: 201 });
}
