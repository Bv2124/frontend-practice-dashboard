/**
 * WHAT:  POST /api/notes reads a JSON body, validates it and answers 201 (created) or 400 (bad input).
 * WHY:   Every API interview has a "create" endpoint. They check body parsing, validation
 *        and that you pick the right status code instead of returning 200 or crashing with 500.
 * HOW:
 *   1. `await req.json()` inside try/catch (invalid JSON throws).
 *   2. Check the shape and type of the value (never trust client input).
 *   3. Store a trimmed copy.
 *   4. Return it with status 201.
 * EDGE CASES: invalid JSON, missing text, empty or spaces only, text that is not a string.
 */
const notes: { id: number; text: string }[] = [];
let nextId = 1;

// GET /api/notes: list what was created so far.
export async function GET() {
  return Response.json(notes);
}

export async function POST(req: Request) {
  // STEP 1: parse the body. `req.json()` returns a Promise and throws on malformed JSON.
  // COMMON MISTAKE: no try/catch. A bad body becomes an unhandled error and a 500 instead of a 400.
  let body: { text?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // STEP 2: validate. The client can send anything, so check the type before calling string methods.
  // `body` could even be `null` ("null" is valid JSON), hence `body?.text`.
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!text) {
    return Response.json({ error: "text is required" }, { status: 400 });
  }

  // STEP 3: create the note from the trimmed text (never store the raw input blindly).
  const note = { id: nextId++, text };
  notes.push(note);

  // STEP 4: 201 Created, with the created resource in the body.
  // INTERVIEW TIP: 400 = the client's input is wrong; 500 = our code is broken. Do not mix them up.
  return Response.json(note, { status: 201 });
}
