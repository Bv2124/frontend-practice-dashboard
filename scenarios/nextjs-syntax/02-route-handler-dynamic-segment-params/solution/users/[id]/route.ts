/**
 * WHAT:  A dynamic Route Handler: GET /api/users/:id returns one user or a 404.
 * WHY:   Interviewers check you know that `params` is a Promise and that URL values are strings.
 * HOW:
 *   1. File convention: app/api/users/[id]/route.ts. The brackets make `id` a dynamic segment.
 *   2. The second argument of the handler is `{ params }`, a Promise.
 *   3. `await` it, convert the string to a number, look the user up.
 *   4. Answer 404 with a JSON error when nothing matches.
 * EDGE CASES: unknown id (99), not a number ("abc" becomes NaN and matches nothing).
 */
const users = [
  { id: 1, name: "Ada" },
  { id: 2, name: "Linus" },
];

// The type says: params resolves to an object with one string key named after the folder.
type Ctx = { params: Promise<{ id: string }> };

// STEP 1: the handler receives (request, context). We do not need the request, so `_req`.
export async function GET(_req: Request, { params }: Ctx) {
  // STEP 2: unwrap the Promise.
  // COMMON MISTAKE: `const { id } = params;` (no await) gives `undefined`.
  const { id } = await params;

  // STEP 3: URL values are always strings, so convert before comparing with a number.
  // COMMON MISTAKE: `u.id === id` is `1 === "1"`, which is false.
  const user = users.find((u) => u.id === Number(id));

  // STEP 4: a missing resource is 404, with a JSON body the client can read.
  // INTERVIEW TIP: 404 = "no such thing"; 400 would mean "your request is malformed".
  if (!user) {
    return Response.json({ error: "User not found" }, { status: 404 });
  }
  return Response.json(user);
}
