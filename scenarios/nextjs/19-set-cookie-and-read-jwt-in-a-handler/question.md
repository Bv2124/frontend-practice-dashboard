# Set cookie and read JWT in a handler

Implement cookie based login in Route Handlers. **Write the JWT by hand with `node:crypto`**: no `jsonwebtoken` or `jose` package.

## Endpoints
| Route | Behaviour |
|---|---|
| `POST /api/auth/login` | body `{ username, password }`. Missing or non string fields → **400**. Unknown user or wrong password → **401** (same message). Success → **200** `{ ok: true, user }` and a `Set-Cookie` header with the token. |
| `GET /api/auth/me` | read the cookie, verify it, return **200** `{ id, username, role, expiresAt }`. No cookie, bad signature, malformed or expired token → **401**. |
| `POST /api/auth/logout` | **200** and a `Set-Cookie` that clears the cookie. |

## Token format
- `header.payload.signature`, each part **base64url** encoded (no `=` padding, `-` and `_` instead of `+` and `/`).
- header: `{ "alg": "HS256", "typ": "JWT" }`.
- payload: `{ sub, name, role, iat, exp }`. `iat` and `exp` are **seconds**. Lifetime: 900 seconds.
- signature: `HMAC-SHA256(SECRET, header + "." + payload)`, base64url encoded.
- Verification must check the algorithm, the signature (in constant time) and `exp`.

## Cookie
`token=<jwt>; Path=/; HttpOnly; SameSite=Lax; Max-Age=900` (add `Secure` in production).

## Helpers provided
- The clock: send `x-test-now` (milliseconds) and use `nowSeconds(req)`, so the results are the same on every run.
- `users.ts` with two demo users and `SECRET` in `jwt.ts`.
- The request list contains tokens that were signed with that secret, so your verification has to accept them, reject the tampered one, and reject the expired one.

Read cookies with `req.cookies` (never `cookies()` from `next/headers`).
