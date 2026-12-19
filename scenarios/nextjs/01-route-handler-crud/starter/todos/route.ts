import { todos } from "../db";

// GET /api/todos -> list all todos
export async function GET() {
  // TODO: return the todos with status 200.
  return Response.json({ error: "Not implemented" }, { status: 501 });
}

// POST /api/todos -> create a todo
export async function POST(req: Request) {
  // TODO: read the JSON body, validate `title` (400 if missing/empty),
  // create { id: newId(), title, done: false }, push it, return it with status 201.
  void req;
  void todos;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}
