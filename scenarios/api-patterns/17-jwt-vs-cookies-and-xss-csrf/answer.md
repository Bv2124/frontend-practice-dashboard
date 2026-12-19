# JWT vs cookies and XSS / CSRF

**A JWT is a signed token format. A cookie is a way the browser stores and automatically sends data.** They are not opposites: the real choice is where the token is stored and how it is sent, and each choice trades XSS risk against CSRF risk.

## Analogy
A hotel key card (the token) can be kept in your **wallet** (`localStorage`: any pickpocket script on the page can take it, but it only works when YOU hand it over) or in a **door slot that inserts itself** (cookie: it is used automatically, so someone can trick you into walking through a door, but a pickpocket cannot lift it out if the slot is locked, `HttpOnly`).

## The two things being compared
| | JWT | Session cookie |
|---|---|---|
| What it is | a signed, self-contained token (`header.payload.signature`) | a random session id (or any value) the browser stores and sends |
| Where the data lives | inside the token (claims), server stays stateless | on the server (session store), the cookie only holds the id |
| Revoking | hard: valid until it expires (needs a deny list or short life) | easy: delete the session on the server |
| Size | bigger | tiny |
| Sent how | you decide (usually `Authorization: Bearer ...` header) | the browser adds it automatically to matching requests |

A JWT can **also** be stored in an `HttpOnly` cookie. Many secure setups do exactly that.

## Where to store it
| Storage | Readable by JS (XSS can steal it)? | Sent automatically (CSRF risk)? | Survives reload? | Verdict |
|---|---|---|---|---|
| `localStorage` | yes | no | yes | simple but one XSS leaks the token |
| `sessionStorage` | yes | no | per tab only | same XSS risk |
| JS memory (a variable) | yes, but harder to grab | no | no | safer, needs a silent refresh on reload |
| `HttpOnly` cookie | **no** | **yes** | yes | best against token theft, needs CSRF defence |

## XSS versus CSRF
```mermaid
flowchart LR
    A[XSS: attacker script runs in YOUR page] --> B[reads localStorage and JS memory]
    A --> C[can call your API as the user, even with HttpOnly cookies]
    D[CSRF: attacker page triggers a request to YOUR site] --> E[browser attaches cookies automatically]
    E --> F[server thinks the user did it]
```

- **XSS (cross-site scripting)**: the attacker gets their JavaScript to run on your site (unsafe `innerHTML` / `dangerouslySetInnerHTML`, injected comments, a compromised npm package). It can read `localStorage`, so a stored JWT is **stolen** and reused from anywhere. `HttpOnly` stops the **theft**, but XSS can still make requests as the user while the page is open. So `HttpOnly` reduces the damage, it does not cure XSS.
- **CSRF (cross-site request forgery)**: the user is logged in to your site and visits `evil.com`, which submits a form or request to your API. The browser **automatically attaches your cookie**. Tokens kept in `localStorage` and sent by a header are **not** attached automatically, so they are not vulnerable to CSRF.

## Defences
| Attack | Defences |
|---|---|
| XSS | escape output (React does by default), avoid `dangerouslySetInnerHTML`, sanitise HTML (DOMPurify), strict **CSP**, audit dependencies, `HttpOnly` cookies for tokens |
| CSRF | `SameSite=Lax` or `Strict` cookies, **CSRF token** (synchroniser or double submit), check `Origin` / `Referer`, require a custom header (such as `X-Requested-With` or a JSON content type), do not change state with GET |
| Both | HTTPS only (`Secure` cookies), short token lifetimes, rotate refresh tokens |

Typical cookie flags: `Set-Cookie: session=abc; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600`.

## Recommended setup for a normal web app
- Short lived **access token** (about 5 to 15 minutes) and a long lived **refresh token**.
- Keep the **refresh token in an `HttpOnly; Secure; SameSite` cookie**, scoped to the refresh path.
- Keep the access token **in memory** (or also in a cookie), and refresh silently on page load and on `401`.
- Add CSRF protection for cookie authenticated, state changing endpoints.
- Simple first-party apps can use a plain **server session cookie**: it is easy to revoke and the simplest secure choice.
- Use JWT when you really need stateless verification across services (APIs, microservices, third parties).

## What to say in the interview
"JWT and cookies are not alternatives. JWT is a token format, a cookie is a storage and transport mechanism. If I keep a token in localStorage, any XSS can steal it. If I use an HttpOnly cookie, scripts cannot read it, but the browser sends it automatically, so I must defend against CSRF with SameSite cookies and a CSRF token or origin check. My default is a short lived access token in memory plus a refresh token in an HttpOnly, Secure, SameSite cookie, with a strict CSP and output escaping against XSS. For a simple first-party site I would just use a server session cookie, because it is easy to revoke."

## Common mistakes
- Saying "cookies are insecure" or "JWT is insecure". The risks come from how they are stored and sent.
- Putting secrets or sensitive personal data in the JWT payload. It is only **encoded**, anyone can read it.
- Long lived JWTs with no way to revoke them.
- Believing `HttpOnly` makes XSS harmless.
- Believing CORS prevents CSRF (see the CORS scenario).
- `SameSite=None` without `Secure`, or no `SameSite` at all on important cookies.
- Not validating the `alg`, `exp`, `iss` and `aud` of a JWT on the server.

## Common follow-up questions
- What is the difference between `SameSite=Lax` and `Strict`?
- How would you log a user out everywhere if you use JWTs?
- What is a CSP and how would it limit XSS?
- How would you design auth for a single page app plus a separate API domain?
