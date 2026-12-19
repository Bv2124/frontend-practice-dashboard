# Route handler: dynamic segment params

**A folder named in square brackets (`[id]`) is a dynamic segment: Next.js passes its value to the handler in `params`, which is a Promise of an object keyed by the folder name.**
You `await` it, convert the string if needed, and answer 404 when the thing does not exist.

## Analogy
`/api/users/[id]` is a **hotel with numbered doors**: one receptionist (the handler) serves every room. The room number (`id`) comes on a sealed note (`params` Promise) that you open before looking up the guest.

## Key points
- File convention: `app/api/users/[id]/route.ts` matches `/api/users/1`, `/api/users/abc`, any single segment.
- Second handler argument: `{ params }`, typed `Promise<{ id: string }>`.
- `await params` is required. Without it you hold a Promise, not the value.
- Values are always strings. Use `Number(id)` for numeric comparisons.
- 404 for "no such resource"; 400 for "malformed request". Both are defensible for `abc`; pick one and be consistent.
- Variants: `[...slug]` (catch-all, array), `[[...slug]]` (optional catch-all), several brackets (`[team]/[member]`).
- Optional: `RouteContext<'/api/users/[id]'>` gives typed params without hand-writing the type.

## Syntax cheat sheet
```ts
// app/api/users/[id]/route.ts
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = users.find((u) => u.id === Number(id));
  if (!user) return Response.json({ error: "User not found" }, { status: 404 });
  return Response.json(user);
}
```
Why: the folder name `[id]` defines the key, `await` unwraps it, and the explicit 404 tells clients the resource is missing instead of returning an empty 200.

## What to say in the interview
"A bracketed folder makes a dynamic route. The handler gets `{ params }` as its second argument, and in current Next.js that is a Promise, so I `await` it. Path values are strings, so I convert them, and if the lookup fails I return a 404 with a JSON error body."

## Common mistakes
- Forgetting `await params`.
- Comparing `1 === "1"` (always false).
- Returning `200` with `null` for a missing user.
- Naming the folder `{id}` or `:id` instead of `[id]`.
- Reading the id with `req.url.split("/")` instead of `params`.

## Common follow-up questions
- What does a catch-all `[...slug]` return in `params`?
- How do you handle two dynamic segments?
- How would you validate that `id` is a positive integer and answer 400 otherwise?
