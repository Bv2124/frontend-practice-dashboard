# CORS headers

**CORS (Cross-Origin Resource Sharing) is a browser rule that blocks a page from reading responses of another origin unless that server opts in with `Access-Control-*` headers.** The server does not block anything itself; it tells the browser what is allowed.

## Analogy
A **guest list at a club door**. The browser is the bouncer standing next to the visitor. Before a visitor from another place enters (preflight), the bouncer phones the club (the server) and asks "may this guest come in and do this?". The club answers with a list. No answer or a different list and the bouncer sends the guest home. A person who sneaks in through the back (curl) never meets this bouncer.

## Key points
- **Origin** = scheme + host + port. `https://app.example.com` and `http://app.example.com` are different origins.
- **Simple requests** (GET/HEAD/POST with basic headers and content types like `text/plain` or form data) are sent directly; the browser checks `Access-Control-Allow-Origin` on the response.
- **Preflighted requests** (JSON `content-type`, `Authorization` header, `PUT`/`PATCH`/`DELETE`): the browser first sends `OPTIONS` with `Origin`, `Access-Control-Request-Method` and `Access-Control-Request-Headers`.
- The preflight answer must be 2xx and contain `Access-Control-Allow-Methods`, `Access-Control-Allow-Headers`. `Access-Control-Max-Age` caches it.
- The real response must carry `Access-Control-Allow-Origin` too, also on error responses.
- **Allow list, do not reflect.** Copying any `Origin` into the header is the same as `*` and is a security hole.
- **Credentials** (cookies, HTTP auth): the client uses `fetch(url, { credentials: "include" })` and the server must send `Access-Control-Allow-Credentials: true` and a **specific** origin, never `*`.
- Send `Vary: Origin` when the header depends on the request origin.
- Next.js options: per handler (as here), `headers()` in `next.config` for static rules, or middleware to cover many routes. Server Actions and same origin pages need no CORS.
- CORS is **not** authentication or a firewall. Use tokens, cookies with `SameSite` and server side checks.

## Preflight flow

```mermaid
sequenceDiagram
  participant B as Browser (app.example.com)
  participant A as API (api.example.com)
  B->>A: OPTIONS /api/data (Origin, Request-Method, Request-Headers)
  A-->>B: 204 + Allow-Origin, Allow-Methods, Allow-Headers, Max-Age
  B->>A: POST /api/data (Origin, JSON body)
  A-->>B: 201 + Allow-Origin
  Note over B: JS may read the response
```

## Headers at a glance

| Header | Where | Meaning |
|---|---|---|
| `Origin` | request | who is asking |
| `Access-Control-Request-Method` / `-Headers` | preflight request | what the real request will use |
| `Access-Control-Allow-Origin` | response | the one origin (or `*`) that may read it |
| `Access-Control-Allow-Methods` / `-Headers` | preflight response | allowed verbs and request headers |
| `Access-Control-Allow-Credentials` | response | cookies allowed (needs a specific origin) |
| `Access-Control-Max-Age` | preflight response | seconds the preflight may be cached |
| `Access-Control-Expose-Headers` | response | extra response headers JS may read |

## What to say in the interview
"CORS is enforced by the browser. My API keeps an allow list of origins. For a preflight I answer 204 with the allowed methods, headers and a max age. For the real request I echo the exact allowed origin, add `Vary: Origin` and, when cookies are used, `Allow-Credentials: true`. I never use `*` with credentials and I never reflect arbitrary origins. CORS is not a security boundary for the server, so I still authenticate every request."

## Common mistakes
- Reflecting the `Origin` header without checking it.
- `Access-Control-Allow-Origin: *` together with credentials (browsers reject it).
- Adding headers only to the success path, so errors appear as CORS errors.
- Forgetting the `OPTIONS` handler (Next.js answers 405) so the preflight fails.
- Believing CORS protects the API from non browser clients.
- Substring checks for origins (`includes("example.com")`).

## Common follow-up questions
- What is a "simple request"?
- How does a proxy (`rewrites`) avoid CORS entirely? (same origin from the browser's view)
- How do CORS and CSRF differ? (CORS restricts reading, CSRF is about forged writes)
- How do you debug a CORS error? (network tab: look at the preflight status and headers)
