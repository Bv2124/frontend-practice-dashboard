# Set cookie and read JWT in a handler

**A JWT (JSON Web Token) is a signed, base64url encoded JSON document `header.payload.signature` that proves the server issued the claims inside it.** Stored in an `HttpOnly` cookie, the browser sends it back automatically and the server verifies it on every request.

## Analogy
A **festival wristband with a tamper proof seal**. Anyone can read what is printed on it (the payload), but only the organizer owns the machine that makes a valid seal (the secret). Cut or change the band and the seal no longer matches. The band also has an expiry date.

## Key points
- **Three parts**: header (`alg`, `typ`), payload (claims such as `sub`, `role`, `iat`, `exp`) and signature. Encoded with **base64url**.
- **Signed, not encrypted**: the payload is readable by anyone. Never store passwords or secrets in it.
- **HS256** = HMAC with SHA-256 and a shared secret. `RS256` / `ES256` use a private key to sign and a public key to verify (good when other services only verify).
- **Verify on every request**: check the algorithm (reject `none`, do not trust the header to choose), recompute the signature, compare in **constant time** (`timingSafeEqual`), then check `exp` (and optionally `nbf`, `iss`, `aud`).
- **Cookie flags**:
  - `HttpOnly`: JavaScript cannot read it, so XSS cannot steal it.
  - `Secure`: only over HTTPS.
  - `SameSite=Lax` (or `Strict`): limits cross site sending, defence against CSRF.
  - `Path`, `Max-Age` or `Expires`: scope and lifetime.
- **Cookie versus localStorage**: localStorage is readable by any script on the page. A cookie sent automatically needs CSRF thinking (SameSite, CSRF tokens for risky cases).
- **401 vs 403**: 401 = not authenticated (no or invalid token); 403 = authenticated but not allowed.
- **Revocation**: a stateless JWT is valid until `exp`. Use short lifetimes plus a refresh token, or a server side session or denylist if you need instant logout.
- In Next.js handlers read cookies with `req.cookies` and set them with a `Set-Cookie` header or `NextResponse.cookies.set(...)`. In Server Components `cookies()` from `next/headers` is used (not in this harness).
- In production use a maintained library (`jose`), it works in the Edge runtime. Writing it by hand is for understanding.

## Example (the three parts)

```ts
import { createHmac } from "node:crypto";

const b64 = (s: string) => Buffer.from(s).toString("base64url");
const header = b64(JSON.stringify({ alg: "HS256", typ: "JWT" }));
const payload = b64(JSON.stringify({ sub: "2", role: "user", exp: 1700000900 }));
const signature = createHmac("sha256", "secret").update(`${header}.${payload}`).digest("base64url");
const token = `${header}.${payload}.${signature}`;
```

## Login and me flow

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Route Handlers
  B->>S: POST /api/auth/login (username, password)
  S->>S: check password, sign JWT
  S-->>B: 200 + Set-Cookie token=JWT, HttpOnly
  B->>S: GET /api/auth/me (Cookie: token=JWT)
  S->>S: verify signature and exp
  S-->>B: 200 user, or 401
```

## What to say in the interview
"On login I validate the body, check the credentials and answer the same 401 for unknown user and wrong password. Then I sign a short lived JWT with HMAC-SHA256 and set it in an `HttpOnly`, `SameSite=Lax` cookie, `Secure` in production. On each request I read the cookie, check the algorithm, recompute the signature and compare it in constant time, then check `exp`. Any failure is a 401. A JWT cannot be revoked, so I keep the lifetime short and use refresh tokens or a denylist if needed."

## Common mistakes
- Decoding the payload and trusting it without verifying the signature.
- Accepting `alg: none` or the algorithm named by the token.
- Comparing signatures with `===` (timing leak) or calling `timingSafeEqual` with different lengths (it throws).
- Storing the token in localStorage and calling it secure.
- Putting sensitive data in the payload.
- No expiry, or a very long one.
- Clearing a cookie with different `Path` attributes, so it stays.
- Hard coded secrets in the repository.

## Common follow-up questions
- Access token and refresh token: how do they work together?
- How would you rotate the signing secret without logging everyone out? (`kid` header, accept old and new keys)
- Where do you verify the token in Next.js: middleware, handler, data layer?
- When would you choose a session id in a database instead of a JWT?
