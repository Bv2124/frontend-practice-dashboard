// File convention: app/api/users/[id]/route.ts  ->  /api/users/1, /api/users/2, ...
// The folder name [id] becomes the key inside `params`.
const users = [
  { id: 1, name: "Ada" },
  { id: 2, name: "Linus" },
];

// GET /api/users/:id
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  // TODO: unwrap the Promise:  const { id } = await params;
  // TODO: find the user whose id equals Number(id).
  // TODO: if there is none, return Response.json({ error: "User not found" }, { status: 404 }).
  // TODO: otherwise return the user as JSON (status 200).
  void params;
  void users;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}
