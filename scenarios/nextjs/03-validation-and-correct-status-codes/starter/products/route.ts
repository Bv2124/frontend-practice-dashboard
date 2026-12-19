import { authenticate, newId, products } from "../db";

// GET /api/products -> list (public)
export async function GET() {
  return Response.json(products);
}

// POST /api/products -> create (login required)
export async function POST(req: Request) {
  // TODO: 1. call authenticate(req). No session -> 401 { error: "Authentication required" }.
  // TODO: 2. parse the JSON body. Invalid JSON -> 400 (catch the error, do not let it become a 500).
  // TODO: 3. validate name (non empty), sku (/^[A-Z]{3}-\d{3}$/), price (number > 0).
  //          On failure -> 400 { error: "Validation failed", details: ["..."] }.
  // TODO: 4. duplicate sku -> 409 { error: "SKU already exists" }.
  // TODO: 5. create { id: newId(), name, sku, price }, push it, return it with 201.
  // TODO: 6. wrap everything in try/catch and return a generic 500 on unexpected errors.
  void req;
  void authenticate;
  void newId;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}
