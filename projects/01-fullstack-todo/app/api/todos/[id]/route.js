/**
 * WHAT:  PUT /api/todos/:id (update) and DELETE /api/todos/:id (remove).
 * WHY:   Shows dynamic route params and 404 handling.
 */
import { deleteTodo, updateTodo } from "../../../../lib/todos-store";

export const dynamic = "force-dynamic";

export async function PUT(req, { params }) {
  const { id } = await params; // params is a Promise in recent Next.js versions
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const todo = await updateTodo(id, body ?? {});
  return todo ? Response.json(todo) : Response.json({ error: "Todo not found" }, { status: 404 });
}

export async function DELETE(_req, { params }) {
  const { id } = await params;
  const ok = await deleteTodo(id);
  return ok ? new Response(null, { status: 204 }) : Response.json({ error: "Todo not found" }, { status: 404 });
}
