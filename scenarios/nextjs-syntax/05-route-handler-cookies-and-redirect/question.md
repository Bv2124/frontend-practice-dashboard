# Route handler: cookies and redirect

Two small handlers: `preferences/route.ts` reads and sets a **cookie** called `theme`, and `old-dashboard/route.ts` **redirects** to `/dashboard`.

## Requirements
`preferences/route.ts`
- `GET`: read the `theme` cookie sent by the browser. Respond `{ "theme": <value> }`, defaulting to `"light"` when there is no cookie.
- `POST` with body `{ "theme": "dark" }`: allow only `"light"` or `"dark"` (else **400** `{ "error": "theme must be light or dark" }`). On success respond `{ "theme": "dark" }` **and** set a `theme` cookie (`path: "/"`, one year).

`old-dashboard/route.ts`
- `GET`: redirect to `/dashboard` (absolute URL built from the request URL).

> Use `req.cookies` and `NextResponse`. `cookies()` from `next/headers` is not available in this runner.

## Syntax you need
Read a cookie from the request (it may be missing):

```ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const lang = req.cookies.get("lang")?.value ?? "en";
  return NextResponse.json({ lang });
}
```

Set a cookie on the response (create the response first):

```ts
const res = NextResponse.json({ ok: true });
res.cookies.set("lang", "fr", { path: "/", maxAge: 60 * 60 * 24 });
return res;
```

Redirect (the URL must be absolute; `req.url` provides the origin):

```ts
return NextResponse.redirect(new URL("/login", req.url)); // 307 by default
```

## How it is checked
Press **Run**. Compare with this table.

| Request | Status | Body / header |
|---|---|---|
| `GET /api/preferences` (no cookie) | `200` | `{ "theme": "light" }` |
| `GET /api/preferences` with `cookie: theme=dark` | `200` | `{ "theme": "dark" }` |
| `POST /api/preferences` `{ "theme": "dark" }` | `200` | `{ "theme": "dark" }` and a `set-cookie: theme=dark; Path=/; ...` header |
| `POST /api/preferences` `{ "theme": "neon" }` | `400` | `{ "error": "theme must be light or dark" }`, **no** `set-cookie` header |
| `GET /api/old-dashboard` | `307` | `location: http://localhost:3000/dashboard`, empty body |

`501` means the starter is still there.
