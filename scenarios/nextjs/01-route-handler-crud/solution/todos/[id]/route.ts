/**
 * WHAT:  Item route: read, update and delete one todo by id.
 * WHY:   Shows dynamic segments, 404 handling and the 204 (no content) response.
 * HOW:
 *   1. Await `params` (it is a Promise in Next.js 15+), convert id to a number.
 *   2. Find the todo; answer 404 when it does not exist.
 *   3. GET returns it, PUT changes it, DELETE removes it.
 * EDGE CASES: non-numeric id, empty body in PUT, deleting twice.
 */
import { todos } from "../../db";

type Ctx = { params: Promise<{ id: string }> };

// Small helper used by all three handlers.
async function findTodo(params: Ctx["params"]) {
  // STEP 1: COMMON MISTAKE: forgetting `await params` gives you a Promise, not the id.
  const { id } = await params;
  return todos.find((t) => t.id === Number(id));
}

const notFound = () => Response.json({ error: "Todo not found" }, { status: 404 });

// GET /api/todos/:id
export async function GET(_req: Request, { params }: Ctx) {
  const todo = await findTodo(params);
  return todo ? Response.json(todo) : notFound();
}

// PUT /api/todos/:id
export async function PUT(req: Request, { params }: Ctx) {
  const todo = await findTodo(params);
  if (!todo) return notFound();

  let body: { title?: unknown; done?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // STEP 2: only accept values of the right type.
  if (typeof body.title === "string" && body.title.trim()) todo.title = body.title.trim();
  if (typeof body.done === "boolean") todo.done = body.done;
  return Response.json(todo);
}

// DELETE /api/todos/:id
export async function DELETE(_req: Request, { params }: Ctx) {
  const todo = await findTodo(params);
  if (!todo) return notFound();
  todos.splice(todos.indexOf(todo), 1);
  // INTERVIEW TIP: 204 means "done, and there is nothing to send back". Do not add a body.
  return new Response(null, { status: 204 });
}
