# Route handler: dynamic segment params

Write `GET /api/users/:id`. The `[id]` folder name is a **dynamic segment**: one handler serves `/api/users/1`, `/api/users/2`, and so on.

## Requirements
- Export an async `GET(req, { params })` in `users/[id]/route.ts`.
- `await params` to get `id` (it is a **Promise**).
- Find the user whose numeric `id` matches (`id` from the URL is a string).
- Found: status **200** with the user as JSON.
- Not found (including a non-number like `abc`): status **404** with `{ "error": "User not found" }`.

## Syntax you need
The folder name in brackets is the key in `params`, and `params` is a Promise:

```ts
// app/api/teams/[slug]/route.ts  ->  /api/teams/red
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; // "red"
  return Response.json({ slug });
}
```

URL values are strings, so convert before comparing with numbers:

```ts
const item = items.find((i) => i.id === Number(slug));
```

Returning an error status with a body:

```ts
return Response.json({ error: "Not here" }, { status: 404 });
```

## How it is checked
Press **Run**. The runner calls your handler four times. Compare with this table.

| Request | Status | Body |
|---|---|---|
| `GET /api/users/1` | `200` | `{ "id": 1, "name": "Ada" }` |
| `GET /api/users/2` | `200` | `{ "id": 2, "name": "Linus" }` |
| `GET /api/users/99` | `404` | `{ "error": "User not found" }` |
| `GET /api/users/abc` | `404` | `{ "error": "User not found" }` |

`501` means the starter is still there.
