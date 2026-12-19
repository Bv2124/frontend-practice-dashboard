/**
 * WHAT:  Collection route for products: public list (GET) and protected create (POST).
 * WHY:   Interviewers use it to check that you pick the correct status code in the
 *        correct order: 401, 400, 409, 201, and a safe 500.
 * HOW:
 *   1. Authenticate first (401).
 *   2. Parse JSON safely, then validate every field and collect all errors (400).
 *   3. Check state: duplicate sku (409).
 *   4. Create and return 201.
 *   5. A try/catch turns unexpected exceptions into a generic 500.
 * EDGE CASES: invalid JSON, body is not an object, price as a string, sku lowercase.
 */
import { authenticate, newId, products } from "../db";

// One tiny helper keeps every error response in the same shape.
const fail = (status: number, error: string, details?: string[]) =>
  Response.json(details ? { error, details } : { error }, { status });

const SKU_PATTERN = /^[A-Z]{3}-\d{3}$/;

export async function GET() {
  // Public endpoint, 200 by default.
  return Response.json(products);
}

export async function POST(req: Request) {
  try {
    // STEP 1: who are you? No valid token means 401.
    // INTERVIEW TIP: 401 is really "unauthenticated". Say that out loud.
    if (!authenticate(req)) return fail(401, "Authentication required");

    // STEP 2: parse the body. Bad JSON is the CLIENT's mistake, so 400, not 500.
    // COMMON MISTAKE: letting req.json() throw into the generic catch and answering 500.
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return fail(400, "Validation failed", ["Body must be valid JSON"]);
    }
    const data = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;

    // STEP 3: validate every field and collect ALL problems (a form can show them together).
    const details: string[] = [];
    const name = typeof data.name === "string" ? data.name.trim() : "";
    if (!name) details.push("name is required");
    if (typeof data.sku !== "string" || !SKU_PATTERN.test(data.sku)) {
      details.push("sku must look like ABC-123");
    }
    if (typeof data.price !== "number" || !Number.isFinite(data.price) || data.price <= 0) {
      details.push("price must be a number greater than 0");
    }
    if (details.length > 0) return fail(400, "Validation failed", details);

    // The checks above guarantee these types. Narrow them for TypeScript.
    const sku = data.sku as string;
    const price = data.price as number;

    // STEP 4: state check. The input is valid but clashes with existing data: 409 Conflict.
    if (products.some((p) => p.sku === sku)) return fail(409, "SKU already exists");

    // STEP 5: create and answer 201 (Created).
    const product = { id: newId(), name, sku, price };
    products.push(product);
    return Response.json(product, { status: 201 });
  } catch (err) {
    // STEP 6: anything unexpected. Log the details here, never send them to the client.
    // COMMON MISTAKE: returning err.message or a stack trace in a 500 response.
    console.error("POST /api/products failed", err);
    return fail(500, "Internal server error");
  }
}
