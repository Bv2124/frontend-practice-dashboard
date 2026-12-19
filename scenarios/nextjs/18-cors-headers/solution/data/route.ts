/**
 * WHAT:  /api/data with CORS: OPTIONS preflight, GET and POST for an allow list of origins.
 * WHY:   Shows the full browser flow: preflight first, then the real request, both need headers.
 * HOW:
 *   1. Ask evaluateCors() if the Origin is allowed and which headers to add.
 *   2. OPTIONS answers the preflight with 204 and the allowed methods and headers.
 *   3. GET and POST do their work and attach the same CORS headers to the response.
 *   4. Bad origins get 403 without any CORS header, so the browser blocks them.
 * EDGE CASES: no Origin, unknown origin, unsupported preflight method, invalid POST body.
 */
import { ALLOWED_METHODS, evaluateCors, preflightHeaders } from "../cors";

// Small helper so every error looks the same.
const forbidden = () => Response.json({ error: "Origin not allowed" }, { status: 403 });

// STEP 1: preflight. The browser sends OPTIONS before "non simple" requests
// (JSON bodies, custom headers, methods such as PUT or DELETE).
export async function OPTIONS(req: Request) {
  const cors = evaluateCors(req);
  if (!cors.allowed) return forbidden();

  // The method the browser plans to use is in Access-Control-Request-Method.
  const wanted = req.headers.get("access-control-request-method");
  if (wanted && !ALLOWED_METHODS.includes(wanted.toUpperCase())) {
    return Response.json({ error: "Method not allowed" }, { status: 405, headers: cors.headers });
  }

  // INTERVIEW TIP: a preflight succeeds with a 2xx status and no body. 204 is the usual choice.
  return new Response(null, { status: 204, headers: { ...cors.headers, ...preflightHeaders() } });
}

// STEP 2: a normal GET. CORS headers must be on the real response too, not only on the preflight.
export async function GET(req: Request) {
  const cors = evaluateCors(req);
  if (!cors.allowed) return forbidden();
  return Response.json({ items: ["alpha", "beta", "gamma"] }, { headers: cors.headers });
}

// STEP 3: POST with a JSON body.
export async function POST(req: Request) {
  const cors = evaluateCors(req);
  if (!cors.allowed) return forbidden();

  // COMMON MISTAKE: errors without CORS headers look like a CORS failure in the browser console.
  // Always attach cors.headers, also to 4xx responses.
  let body: { name?: unknown } = {};
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400, headers: cors.headers });
  }
  if (typeof body.name !== "string" || !body.name.trim()) {
    return Response.json({ error: "name is required" }, { status: 400, headers: cors.headers });
  }
  return Response.json({ created: body.name.trim() }, { status: 201, headers: cors.headers });
}
