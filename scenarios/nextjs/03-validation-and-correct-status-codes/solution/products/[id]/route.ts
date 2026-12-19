/**
 * WHAT:  Item route for products: read one (GET) and delete one as an admin (DELETE).
 * WHY:   Shows the difference between 401 (not logged in) and 403 (logged in, not allowed),
 *        and the order "auth, permission, then existence".
 * HOW:
 *   1. Await params and convert the id.
 *   2. GET: find the product or 404.
 *   3. DELETE: 401 if anonymous, 403 if not admin, 404 if missing, else 204.
 * EDGE CASES: non numeric id, deleting twice, a user token on an admin route.
 */
import { authenticate, products } from "../../db";

type Ctx = { params: Promise<{ id: string }> };

const fail = (status: number, error: string) => Response.json({ error }, { status });

// Looks up a product by the string id from the URL. Returns undefined for junk ids.
async function findProduct(params: Ctx["params"]) {
  // STEP 1: COMMON MISTAKE: forgetting `await params` (it is a Promise in Next.js 15+).
  const { id } = await params;
  return products.find((p) => String(p.id) === id);
}

export async function GET(_req: Request, { params }: Ctx) {
  // STEP 2: a missing product is a 404.
  const product = await findProduct(params);
  return product ? Response.json(product) : fail(404, "Product not found");
}

export async function DELETE(req: Request, { params }: Ctx) {
  try {
    // STEP 3: authentication first (401), then permission (403).
    // INTERVIEW TIP: 401 = "I do not know who you are", 403 = "I know you, and the answer is no".
    const session = authenticate(req);
    if (!session) return fail(401, "Authentication required");
    if (session.role !== "admin") return fail(403, "Admin only");

    // STEP 4: only now look at the data. Checking existence before permission would
    // let anonymous users probe which ids exist.
    const product = await findProduct(params);
    if (!product) return fail(404, "Product not found");

    products.splice(products.indexOf(product), 1);
    // 204 means success with nothing to send back. Do not add a body.
    return new Response(null, { status: 204 });
  } catch (err) {
    console.error("DELETE /api/products/:id failed", err);
    return fail(500, "Internal server error");
  }
}
