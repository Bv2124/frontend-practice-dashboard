# Route handler: GET returns JSON

Write your first **Route Handler**: a function that answers `GET /api/fruits` with JSON.

## Requirements
- In `fruits/route.ts`, export an async function named `GET`.
- Return the JSON `{ "fruits": ["apple", "banana", "cherry"], "count": 3 }`.
- Respond with status **200**.
- Add a response header `X-Total-Count` with the number of fruits (`"3"`).
- Do **not** export a `POST`: the runner will call it to show you what a missing verb looks like.

## Syntax you need
A handler is an exported function named after the HTTP verb:

```ts
// app/api/colors/route.ts  ->  /api/colors
export async function GET() {
  return Response.json({ ok: true });
}
```

`Response.json(body, init)` takes an optional second argument with `status` and `headers`:

```ts
return Response.json({ message: "created" }, { status: 201, headers: { "X-Request-Id": "abc" } });
```

Header values are always strings: `String(42)` gives `"42"`.

## How it is checked
Press **Run**. The runner calls your handlers directly and prints each response. Compare it with this table.

| Request | Status | Notable header | Body |
|---|---|---|---|
| `GET /api/fruits` | `200` | `content-type: application/json`, `x-total-count: 3` | `{ "fruits": ["apple","banana","cherry"], "count": 3 }` |
| `POST /api/fruits` | `405` | none (the runner prints "does not export POST") | none |

A `501` or `{ "error": "Not implemented" }` means the starter code is still in place.
