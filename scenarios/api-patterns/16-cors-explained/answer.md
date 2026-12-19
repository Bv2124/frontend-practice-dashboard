# CORS explained

**CORS (Cross-Origin Resource Sharing) is a set of HTTP headers that lets a server tell the browser which other origins may read its responses.** Without it, the browser's same-origin policy hides cross-origin responses from your JavaScript.

## Analogy
A building with a security desk (the browser). Visitors from another company (another origin) may only enter if the building's owner (the server) left their name on the guest list (`Access-Control-Allow-Origin`). The desk does the checking, the owner only writes the list. A delivery driver who never goes through the desk (curl, Postman, a server) is not checked at all.

## What is an origin?
An origin is **scheme + host + port**. All three must match to be "same origin".

| URL compared with `https://app.example.com` | Same origin? | Why |
|---|---|---|
| `https://app.example.com/page` | yes | only the path differs |
| `http://app.example.com` | no | scheme differs |
| `https://api.example.com` | no | host differs (subdomain counts) |
| `https://app.example.com:8443` | no | port differs |

## Key points
- **Enforced by the browser, configured by the server.** The request usually still reaches the server and gets processed. The browser then refuses to give the response to your JavaScript. That is why Postman works.
- **Simple requests** (GET / HEAD / POST with a basic content type such as `text/plain` or form data, no custom headers) go straight out. The server replies with `Access-Control-Allow-Origin`.
- **Preflight**: for other requests (`PUT`, `DELETE`, `PATCH`, `Content-Type: application/json`, an `Authorization` header...) the browser first sends an `OPTIONS` request asking "may I?".

```mermaid
sequenceDiagram
    participant B as Browser (app origin)
    participant S as API server
    B->>S: OPTIONS /orders (Origin, Access-Control-Request-Method, Access-Control-Request-Headers)
    S-->>B: 204 + Access-Control-Allow-Origin / Methods / Headers / Max-Age
    Note over B: allowed, so the real request is sent
    B->>S: PUT /orders/1 (Origin, Authorization, JSON body)
    S-->>B: 200 + Access-Control-Allow-Origin
    Note over B: JavaScript can now read the response
```

| Header | Direction | Meaning |
|---|---|---|
| `Origin` | request | who is asking (added by the browser, cannot be faked by page JS) |
| `Access-Control-Allow-Origin` | response | the one allowed origin, or `*` |
| `Access-Control-Allow-Methods` | preflight response | allowed HTTP methods |
| `Access-Control-Allow-Headers` | preflight response | allowed request headers (`Content-Type`, `Authorization`) |
| `Access-Control-Allow-Credentials: true` | response | cookies / auth may be sent and read |
| `Access-Control-Max-Age` | preflight response | seconds the browser may cache the preflight answer |
| `Vary: Origin` | response | tells caches the answer depends on the Origin header |

- **Cookies**: the client must opt in (`fetch(url, { credentials: "include" })`) and the server must send `Access-Control-Allow-Credentials: true` and an **exact** origin. `*` is not allowed with credentials.
- **Fixing it**
  - Server (the real fix): allow the exact origins you trust. Example in Express: `app.use(cors({ origin: "https://app.example.com", credentials: true }))`.
  - Development: use a dev proxy (Vite `server.proxy`, Next.js `rewrites`) so the browser only talks to its own origin.
  - Production: serve the frontend and API from the **same origin** (reverse proxy or API gateway), or configure CORS properly.
  - Never "fix" it with `no-cors` mode: you get an opaque response you cannot read.
- **What CORS does not do**: it is not authentication, and it does not stop someone calling your API with curl. It does not stop CSRF either, since a cross-site form post is a simple request that still reaches your server with cookies attached. Your server must still authenticate and authorise every call.

## What to say in the interview
"An origin is scheme, host and port. The browser's same-origin policy stops JavaScript from reading responses from another origin. CORS is how the server opts in, using `Access-Control-Allow-Origin` and related headers. The browser enforces it, which is why curl works. For non simple requests it sends an OPTIONS preflight first. With cookies I need `credentials: include`, `Allow-Credentials: true` and an exact origin. I fix it on the server by allowing known origins, use a proxy in development, and prefer same origin in production. CORS is not a security layer for the API itself."

## Common mistakes
- Trying to fix CORS in the frontend code (adding headers to the request does nothing, `mode: "no-cors"` gives an unreadable response).
- Using `*` together with credentials.
- Forgetting that the **preflight** needs its own correct response (`OPTIONS` must not return 401 or 404, and must list the request headers).
- Reflecting any `Origin` back as allowed (it is the same as `*` and unsafe with cookies).
- Believing CORS protects the server or stops CSRF.
- Missing `Vary: Origin` when the allowed origin changes per request, which breaks caches.

## Common follow-up questions
- Why does the browser send a preflight for `Content-Type: application/json` but not for a form post?
- What is the difference between CORS and CSP?
- Why do `<img>` and `<script src>` tags work cross-origin without CORS?
- How do you debug a CORS error using the Network tab (look at the OPTIONS request and response headers)?
