# Route handler: POST with a JSON body

**A POST handler reads the body with `await req.json()`, validates it, and replies 201 (Created) on success or 400 (Bad Request) when the input is wrong.**
`req.json()` throws on malformed JSON, so it belongs in a `try/catch`.

## Analogy
The handler is a **post office clerk** receiving a parcel. First check it can be opened (valid JSON), then check what is inside (valid fields), and only then stamp it and file it. A broken parcel is sent back with a note (400), not thrown at the wall (500).

## Key points
- `await req.json()` returns the parsed body. It rejects with a `SyntaxError` for invalid JSON.
- Never trust the client: check the type (`typeof x === "string"`) before calling string methods.
- Remember `null` is valid JSON, so use `body?.text` when you want to be safe.
- Status codes: **201** created, **400** malformed or invalid input, **422** (optional) valid JSON but semantically wrong, **500** only for your bugs.
- Return the created resource in the body so the client gets the new `id`.
- Trim and normalise before storing.
- Other readers: `req.text()`, `req.formData()` (only one can be used per request: the body is a stream).

## Syntax cheat sheet
```ts
// app/api/notes/route.ts
export async function POST(req: Request) {
  let body: { text?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!text) return Response.json({ error: "text is required" }, { status: 400 });

  const note = { id: nextId++, text };
  notes.push(note);
  return Response.json(note, { status: 201 });
}
```
Why: try/catch turns a parse failure into a clean 400, the type check protects the rest of the code, and 201 tells the client something new exists.

## What to say in the interview
"In a POST handler I parse the body with `await req.json()` inside a try/catch, validate the type and content of each field, and return 400 with a clear message for bad input. On success I store a normalised copy and return it with 201. I never let client mistakes become 500s."

## Common mistakes
- No try/catch around `req.json()` (a bad body becomes a 500).
- Forgetting `await` (you validate a Promise).
- Calling `.trim()` on a value that might be a number.
- Returning 200 instead of 201 for creates.
- Reading the body twice (`req.json()` then `req.text()`) which throws "body already used".

## Common follow-up questions
- When is 422 better than 400?
- How would you validate with zod and return all errors at once?
- How do you limit the request size, and where is idempotency (a repeated POST) handled?
