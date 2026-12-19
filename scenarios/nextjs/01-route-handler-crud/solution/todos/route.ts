/**
 * WHAT:  Collection route: list todos (GET) and create a todo (POST).
 * WHY:   Interviewers ask for a small CRUD API to check HTTP verbs, validation and status codes.
 * HOW:
 *   1. Export one async function per HTTP verb.
 *   2. Read and validate the JSON body.
 *   3. Change the shared in-memory array.
 *   4. Return Response.json(...) with the right status code.
 * EDGE CASES: invalid JSON, missing title, title with only spaces.
 */
import { newId, todos } from "../db";

// STEP 1: GET /api/todos
export async function GET() {
  // 200 is the default status, so no options are needed.
  return Response.json(todos);
}

// STEP 2: POST /api/todos
export async function POST(req: Request) {
  // COMMON MISTAKE: req.json() throws on invalid JSON. Catch it and answer 400, not 500.
  let body: { title?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // STEP 3: validate input before touching the data.
  const title = typeof body.title === "string" ? body.title.trim() : "";
  if (!title) {
    return Response.json({ error: "title is required" }, { status: 400 });
  }

  // STEP 4: create, store and return with 201 (Created).
  // INTERVIEW TIP: 201 for a successful create, not 200.
  const todo = { id: newId(), title, done: false };
  todos.push(todo);
  return Response.json(todo, { status: 201 });
}
