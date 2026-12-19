/**
 * WHAT:  GET /api/cart (read), POST /api/cart (add a product), DELETE /api/cart (empty it).
 * WHY:   The cart lives on the server, so the browser only sends product ids and quantities.
 * HOW:   Validate the body, call the cart store, answer with the whole updated cart.
 * INTERVIEW TIP: every cart call returns the FULL cart, so the UI never has to guess the total.
 */
import { addToCart, clearCart, getCart, MAX_QTY } from "../../../lib/cart-store";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(await getCart());
}

export async function POST(req) {
  // STEP 1: parse the body. A broken body is the client's fault: 400, not 500.
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // STEP 2: validate. qty is optional and defaults to 1.
  const productId = typeof body?.productId === "string" ? body.productId : "";
  const qty = body?.qty === undefined ? 1 : body.qty;
  if (!productId) return Response.json({ error: "productId is required" }, { status: 400 });
  if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) {
    return Response.json({ error: `qty must be a whole number from 1 to ${MAX_QTY}` }, { status: 400 });
  }

  // STEP 3: add it. null means the product does not exist.
  const cart = await addToCart(productId, qty);
  return cart ? Response.json(cart, { status: 201 }) : Response.json({ error: "Product not found" }, { status: 404 });
}

export async function DELETE() {
  return Response.json(await clearCart());
}
