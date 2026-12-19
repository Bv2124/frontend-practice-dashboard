# CORS headers

A frontend at `https://app.example.com` calls your Next.js API on another origin. Browsers block the response unless the API sends the right **CORS** headers.

Implement `GET`, `POST` and `OPTIONS` for `/api/data`.

## Rules
- Allowed origins: `https://app.example.com` and `https://admin.example.com`.
- **Preflight** (`OPTIONS` with `Origin` and `Access-Control-Request-Method`):
  - allowed origin and method (`GET`, `POST`) → **204** with `Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`, `Access-Control-Allow-Headers` (`content-type, authorization`), `Access-Control-Max-Age: 600`;
  - allowed origin but another method (for example `DELETE`) → **405**;
  - disallowed origin → **403** `{ "error": "Origin not allowed" }`.
- **GET / POST with an allowed origin** → normal response (`GET` 200 with `{ items: [...] }`, `POST` 201 with `{ created: name }`) plus `Access-Control-Allow-Origin: <that origin>`, `Access-Control-Allow-Credentials: true` and `Vary: Origin`.
- **GET / POST with a disallowed origin** → **403** and **no** CORS headers.
- **No `Origin` header** (same origin, curl, server to server) → normal response, no CORS headers.
- `POST` without a string `name` → **400**.

## Files
| File | Purpose |
|---|---|
| `cors.ts` | helpers that decide and build the headers |
| `data/route.ts` | the three handlers |

Never answer with `*` here, because credentials are allowed.
