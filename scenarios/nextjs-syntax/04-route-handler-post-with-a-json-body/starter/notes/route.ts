// File convention: app/api/notes/route.ts  ->  /api/notes
// A tiny in-memory store. It resets when the server restarts.
const notes: { id: number; text: string }[] = [];
let nextId = 1;

// GET /api/notes -> list (already done, so you can see what you created)
export async function GET() {
  return Response.json(notes);
}

// POST /api/notes   body: { "text": "Buy milk" }
export async function POST(req: Request) {
  // TODO 1: read the body with `await req.json()` inside try/catch.
  //         If it throws (invalid JSON): return Response.json({ error: "Invalid JSON" }, { status: 400 }).
  // TODO 2: validate: `text` must be a string that is not empty after .trim().
  //         Otherwise: return Response.json({ error: "text is required" }, { status: 400 }).
  // TODO 3: create { id: nextId++, text: <trimmed text> }, push it into `notes`,
  //         and return it with status 201.
  void req;
  void nextId;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}
