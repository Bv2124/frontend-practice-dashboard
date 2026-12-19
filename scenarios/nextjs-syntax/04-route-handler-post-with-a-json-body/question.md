# Route handler: POST with a JSON body

Finish `POST /api/notes`: read the JSON body, validate it, and answer **201** when a note is created or **400** when the input is wrong. `GET` is already written so you can see the stored notes.

## Requirements
- Read the body with `await req.json()`. Invalid JSON must give **400** `{ "error": "Invalid JSON" }`, not a crash.
- `text` must be a string that is not empty after trimming. Otherwise **400** `{ "error": "text is required" }`.
- On success store `{ id, text }` (with the **trimmed** text) and answer **201** with that note.

## Syntax you need
Reading and guarding the body:

```ts
export async function POST(req: Request) {
  let body: { name?: unknown };
  try {
    body = await req.json();      // Promise; throws on malformed JSON
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  // ...
}
```

Checking a value's type before using it:

```ts
const name = typeof body.name === "string" ? body.name.trim() : "";
if (!name) return Response.json({ error: "name is required" }, { status: 400 });
```

Created resource:

```ts
return Response.json(item, { status: 201 });
```

## How it is checked
Press **Run**. The runner fires six requests in order (the in-memory list survives between them). Compare with this table.

| Request | Body sent | Status | Response body |
|---|---|---|---|
| `POST /api/notes` | `{ "text": "Buy milk" }` | `201` | `{ "id": 1, "text": "Buy milk" }` |
| `POST /api/notes` | `{ "text": "  Call Sam  " }` | `201` | `{ "id": 2, "text": "Call Sam" }` |
| `POST /api/notes` | `{ "text": "   " }` | `400` | `{ "error": "text is required" }` |
| `POST /api/notes` | `{ "text": 42 }` | `400` | `{ "error": "text is required" }` |
| `POST /api/notes` | `{oops, not json` | `400` | `{ "error": "Invalid JSON" }` |
| `GET /api/notes` | none | `200` | `[ { "id": 1, "text": "Buy milk" }, { "id": 2, "text": "Call Sam" } ]` |

`501` means the starter is still there. A final list with extra or untrimmed notes means validation is missing.
