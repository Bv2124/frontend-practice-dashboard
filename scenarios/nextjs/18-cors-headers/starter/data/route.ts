import { evaluateCors } from "../cors";

// OPTIONS /api/data -> CORS preflight
export async function OPTIONS(req: Request) {
  // TODO: answer 204 with the preflight headers, 405 for a bad method, 403 for a bad origin.
  void req;
  void evaluateCors;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}

// GET /api/data -> list items
export async function GET(req: Request) {
  // TODO: block bad origins with 403, otherwise return { items } with the CORS headers.
  void req;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}

// POST /api/data -> create something
export async function POST(req: Request) {
  // TODO: same CORS handling, validate `name`, return 201 { created: name }.
  void req;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}
