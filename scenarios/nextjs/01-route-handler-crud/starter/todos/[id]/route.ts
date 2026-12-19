import { todos } from "../../db";

type Ctx = { params: Promise<{ id: string }> };

// GET /api/todos/:id
export async function GET(_req: Request, { params }: Ctx) {
  // TODO: await params, find the todo, return 404 if missing, else 200 with the todo.
  const { id } = await params;
  void id;
  void todos;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}

// PUT /api/todos/:id
export async function PUT(req: Request, { params }: Ctx) {
  // TODO: update title and/or done. 404 if missing, 400 if the body is not valid.
  void req;
  void params;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}

// DELETE /api/todos/:id
export async function DELETE(_req: Request, { params }: Ctx) {
  // TODO: remove the todo. 404 if missing, else 204 with no body.
  void params;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}
