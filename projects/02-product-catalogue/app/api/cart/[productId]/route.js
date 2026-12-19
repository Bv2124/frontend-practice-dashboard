/**
 * WHAT:  PATCH /api/cart/:productId (set quantity) and DELETE /api/cart/:productId (remove a line).
 * WHY:   Shows a dynamic route segment and honest 404s for things that are not in the cart.
 * HOW:   Read the id from params, validate the body, call the store.
 */
import { MAX_QTY, removeFromCart, setQuantity } from "../../../../lib/cart-store";

export const dynamic = "force-dynamic";

export async function PATCH(req, { params }) {
  const { productId } = await params; // params is a Promise in recent Next.js versions
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const qty = body?.qty;
  if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) {
    return Response.json({ error: `qty must be a whole number from 1 to ${MAX_QTY}` }, { status: 400 });
  }
  const cart = await setQuantity(productId, qty);
  return cart ? Response.json(cart) : Response.json({ error: "Not in the cart" }, { status: 404 });
}

export async function DELETE(_req, { params }) {
  const { productId } = await params;
  const cart = await removeFromCart(productId);
  return cart ? Response.json(cart) : Response.json({ error: "Not in the cart" }, { status: 404 });
}
