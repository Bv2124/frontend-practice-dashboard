/**
 * WHAT:  The smallest Route Handler: GET /api/fruits returns JSON, a status and a header.
 * WHY:   Interviewers check that you know a route handler is just an exported function
 *        named after an HTTP verb that returns a Web `Response`.
 * HOW:
 *   1. File convention: app/api/fruits/route.ts  ->  URL /api/fruits.
 *   2. Export an async function named GET.
 *   3. Return Response.json(data, { status, headers }).
 * EDGE CASES: a verb you do not export (POST here) automatically answers 405.
 */
const fruits = ["apple", "banana", "cherry"];

// STEP 1: export one async function per HTTP verb. The name MUST be upper case.
// COMMON MISTAKE: `export default function` or a lower case `get` is not a route handler.
export async function GET() {
  // STEP 2: build the payload. A plain object is easiest to read for a client.
  const payload = { fruits, count: fruits.length };

  // STEP 3: Response.json serialises the object and sets content-type: application/json.
  // INTERVIEW TIP: 200 is the default status; writing it out makes the intent obvious.
  return Response.json(payload, {
    status: 200,
    // STEP 4: header values are strings, so convert the number first.
    headers: { "X-Total-Count": String(fruits.length) },
  });
}
