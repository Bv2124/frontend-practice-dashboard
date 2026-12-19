import { authenticate, products } from "../../db";

type Ctx = { params: Promise<{ id: string }> };

// GET /api/products/:id
export async function GET(_req: Request, { params }: Ctx) {
  // TODO: await params, find the product by numeric id. Not found -> 404 { error: "Product not found" }.
  void params;
  void products;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}

// DELETE /api/products/:id (admin only)
export async function DELETE(req: Request, { params }: Ctx) {
  // TODO: no session -> 401. Session with role !== "admin" -> 403 { error: "Admin only" }.
  // TODO: unknown id -> 404. Otherwise remove it and return new Response(null, { status: 204 }).
  void req;
  void params;
  void authenticate;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}
