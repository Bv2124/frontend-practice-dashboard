# Frontend security (XSS, CSRF, CSP, secrets)

**Frontend security means assuming the browser is untrusted: stop attacker script from running (XSS), stop other sites from acting as the user (CSRF), limit damage with headers and cookie flags, and never ship a secret to the client.** The server is the real security boundary, and the frontend's job is to avoid creating holes and to add layers.

## Analogy
A **bank branch**. Escaping user input is checking every parcel for dangerous items (XSS prevention). CSP is the rule that only staff-approved couriers may enter. CSRF protection is checking that the instruction to move money truly came from the account holder and not from a forged note posted through the door. Secrets are the vault combination: you never print it on the public leaflet.

## 1. XSS (cross-site scripting)

Attacker-controlled data runs as script in your origin, so it can read the DOM, call your API as the user, and steal anything readable by JavaScript.

| Type | How it happens |
|---|---|
| Stored | Malicious input saved (comment, profile name) and later rendered to other users |
| Reflected | Input from the URL echoed back in the response |
| DOM based | Client code puts untrusted data (`location.hash`, `postMessage`, API data) into a dangerous sink |

**React helps:** JSX escapes values rendered as text (`<p>{comment}</p>` is safe). It does **not** protect you from:
- `dangerouslySetInnerHTML={{ __html: userHtml }}`
- `href={userUrl}` where the value is `javascript:alert(1)`
- `innerHTML`, `outerHTML`, `document.write`, `insertAdjacentHTML`
- `eval`, `new Function`, `setTimeout("string")`
- Server rendering strings into inline `<script>` (JSON injected without escaping `<`), and unsanitised markdown renderers
- Third-party libraries that write to the DOM directly

**Defences**
1. Render as text by default. Avoid HTML sinks.
2. When you must render rich text, sanitise with an allow-list sanitiser (**DOMPurify**) at render time, and ideally sanitise on the server as well. Prefer a restricted format such as Markdown with a safe renderer.
3. Validate and allow-list URL schemes (`https:`, `mailto:`) before putting a user URL in `href` or `src`.
4. Use a **CSP** (below) as the second layer, plus **Trusted Types** (`require-trusted-types-for 'script'`) in Chromium-based browsers to block raw strings reaching HTML sinks.
5. Set `HttpOnly` on session cookies so injected script cannot read them. This limits theft but does not stop the attacker acting as the user while the page is open.
6. Output-encode on the server for the right context (HTML, attribute, URL, JS).

```tsx
import DOMPurify from "dompurify";

function Comment({ html }: { html: string }) {
  // Allow only a small set of tags and attributes.
  const clean = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ["b", "i", "em", "strong", "a", "p", "ul", "li"],
    ALLOWED_ATTR: ["href"],
  });
  return <div dangerouslySetInnerHTML={{ __html: clean }} />;
}

function safeHref(url: string) {
  try {
    const u = new URL(url, window.location.origin);
    return ["https:", "http:", "mailto:"].includes(u.protocol) ? u.href : "#";
  } catch {
    return "#";
  }
}
```

## 2. CSRF (cross-site request forgery)

A malicious site makes the victim's browser send a request to your site, and the browser attaches the victim's **cookies automatically**. If the server trusts the cookie alone, the attacker triggers state changes (transfer money, change email). CSRF only matters for credentials the browser attaches on its own (cookies, HTTP auth), **not** for tokens that JavaScript adds to a header (`Authorization: Bearer`).

**Defences (layered)**
- `SameSite=Lax` (the default in modern browsers) or `Strict` on session cookies: the cookie is not sent on cross-site POSTs. `Lax` still sends on top-level GET navigations, so never change state on GET.
- **Anti-CSRF token** (synchroniser token or double-submit cookie) required on every state-changing request, verified server-side.
- Check the `Origin` (or `Referer`) header on state-changing requests, and require a custom header such as `X-Requested-With` or `Content-Type: application/json`, which cross-site forms cannot send without a CORS preflight.
- Re-authenticate for sensitive actions (change password, big transfer).
- Strict **CORS**: allow-list exact origins, never `*` together with credentials, and never reflect any `Origin`.
- Note: SameSite is by **site** (registrable domain), so sibling subdomains are same-site. A compromised subdomain can still attack, so keep untrusted content on a separate registrable domain.

## 3. CSP and security headers

A **Content Security Policy** tells the browser which sources of script, style, images and frames are allowed, so injected inline script fails to run.

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'nonce-r4nd0m' 'strict-dynamic';
  style-src 'self' 'nonce-r4nd0m';
  img-src 'self' data: https://images.example-cdn.com;
  connect-src 'self' https://api.example.com;
  frame-ancestors 'none';
  base-uri 'none';
  object-src 'none';
  form-action 'self';
  report-to csp-endpoint
```

- Use a **per-response nonce** (generated in middleware) or hashes instead of `'unsafe-inline'`. `'strict-dynamic'` lets nonce-approved scripts load their own dependencies.
- **Rollout:** start with `Content-Security-Policy-Report-Only` and a reporting endpoint, fix violations (inline scripts, third-party tags), then enforce. Keep monitoring reports.
- Other headers: `Strict-Transport-Security` (HSTS, with `includeSubDomains`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (disable camera, mic, geolocation unless needed), `frame-ancestors` in CSP (and legacy `X-Frame-Options: DENY`) against **clickjacking**, `Cross-Origin-Opener-Policy` and `Cross-Origin-Resource-Policy` for isolation.

## 4. Tokens and session storage

| Storage | XSS can read it? | CSRF risk | Notes |
|---|---|---|---|
| `localStorage` / `sessionStorage` | Yes | None (you attach it manually) | Easy to steal with one XSS. Avoid for long-lived tokens |
| Cookie `HttpOnly; Secure; SameSite=Lax/Strict` | No (script cannot read it, but can still make requests) | Yes, needs the CSRF defences above | Recommended for sessions |
| In memory only (JS variable) | Harder, but still reachable by XSS | None | Lost on refresh, pair with a refresh cookie |

**Recommended pattern:** a short-lived access token (in memory or a cookie) plus a **refresh token in an `HttpOnly; Secure; SameSite` cookie**, rotated on use with reuse detection. Or simpler: a server session id in an `HttpOnly` cookie (a backend-for-frontend, BFF, keeps tokens server-side so the browser never sees them). Always use HTTPS, short lifetimes, logout that revokes server-side, and `__Host-` cookie prefix where possible.

## 5. Secrets

- **Everything in the bundle is public.** That includes `NEXT_PUBLIC_*`, `VITE_*`, minified code, source maps, and hidden UI. Do not put private API keys, database URLs, signing keys or client secrets there. Obfuscation is not security.
- Keep secrets on the server: Route Handlers, Server Actions, a BFF or a proxy that adds the key. Use a secret manager and CI secret store, scoped per environment, rotated, with leak scanning (gitleaks, GitHub secret scanning) and pre-commit checks.
- Keys that must be public (maps, analytics, Stripe publishable key) are restricted at the provider: allowed origins or referrers, quotas, scopes.
- Do not log tokens, put them in URLs (they leak through Referer and history), or commit `.env` files. Use `.env.example` only.
- If a secret leaked, **rotate it first**, then clean the history.
- Avoid shipping source maps publicly if they expose internal paths, or upload them privately to your error tracker.

## 6. Other risks
- **Open redirects:** validate `?next=` against an allow-list or require a same-origin relative path.
- **Third-party scripts and supply chain:** minimise tags, load analytics sandboxed or server-side, use **Subresource Integrity** (`integrity="sha384-..."`) on CDN files, lockfiles and `npm audit`/Dependabot/Renovate, review new dependencies, pin install scripts (`--ignore-scripts` where possible).
- **`postMessage`:** always check `event.origin` and validate the data shape.
- **`target="_blank"`:** `rel="noopener noreferrer"` (modern browsers default to noopener, but keep it explicit).
- **File uploads:** validate type and size on the server, never serve user uploads from your main origin with executable types, serve from a separate domain with `Content-Disposition` and `nosniff`.
- **Sensitive data in the browser:** do not store PII or card data in `localStorage`, `IndexedDB` or logs. Clear on logout. Use `autocomplete="off"` or `new-password` where appropriate and never cache authenticated responses (`Cache-Control: no-store`).
- **Client-side checks are UX, not security.** Hiding a button does not authorise an action: enforce on the server (including object-level access, to prevent IDOR).

## Release checklist
- [ ] No `dangerouslySetInnerHTML` or HTML sinks without DOMPurify and a reviewed reason
- [ ] User URLs scheme-checked, redirects allow-listed
- [ ] Session cookie `HttpOnly; Secure; SameSite`, CSRF protection on state-changing requests
- [ ] CSP enforced (nonce based), `frame-ancestors`, HSTS, `nosniff`, Referrer-Policy, Permissions-Policy
- [ ] CORS allow-list, no wildcard with credentials
- [ ] No secrets or private keys in the bundle, source maps, or repo (secret scan passes)
- [ ] Third-party scripts reviewed, SRI where applicable, dependencies audited and lockfile committed
- [ ] Server validates and authorises every request
- [ ] Rate limiting and bot protection on login and sensitive endpoints
- [ ] CSP and error reporting wired to monitoring, penetration test findings triaged

## Key points
- Defence in depth: prevent (escape, sanitise), contain (CSP, HttpOnly, SameSite), detect (reports, monitoring).
- React escapes text, not HTML, URLs or script sinks.
- CSRF affects cookie-based auth. Bearer tokens in headers are not auto-attached, but are exposed to XSS if stored in `localStorage`.
- CSP needs nonces or hashes, and a report-only phase.
- Nothing in the client is secret. Move secrets behind a server or BFF.
- The server enforces authorisation. The frontend only improves experience.

## What to say in the interview
"I think in layers. For XSS I render everything as text, sanitise any rich HTML with DOMPurify, validate URL schemes, and add a nonce-based CSP, rolled out in report-only first, with Trusted Types where supported. For auth I prefer an HttpOnly, Secure, SameSite session or refresh cookie, ideally behind a backend-for-frontend, so script cannot read the token. Because cookies are sent automatically I add CSRF protection: SameSite, an anti-CSRF token or Origin check, and no state change on GET. Secrets never go to the client, since anything in `NEXT_PUBLIC_` or the bundle is public, so keys stay server side and public keys are restricted at the provider. I add HSTS, frame-ancestors, strict CORS, SRI and audited dependencies, and I treat all client checks as UX because the server must authorise every request."

## Common mistakes
- Believing "React is safe from XSS" and then using `dangerouslySetInnerHTML` or `href={userInput}`.
- Storing long-lived tokens in `localStorage`.
- Putting API keys in `NEXT_PUBLIC_` variables or the repo.
- CORS set to `*` or reflecting any origin with credentials enabled.
- CSP with `'unsafe-inline'` and `'unsafe-eval'` everywhere, which gives almost no XSS protection.
- Enforcing CSP without a report-only phase, breaking the site.
- Changing state with GET requests.
- Hiding admin UI and assuming the endpoint is protected.
- Sanitising on input once and trusting it forever, instead of at output.

## Common follow-up questions
- Where would you store a JWT and why? (not `localStorage`; in an `HttpOnly; Secure; SameSite` cookie, or keep it server side behind a BFF)
- Does React protect you from XSS completely? Where does it not? (it escapes text only; dangerous sinks, `javascript:` URLs, raw HTML, third-party libs)
- How does SameSite change your CSRF defence? (blocks cross-site cookie sending by default, but not same-site subdomains, and Lax allows top-level GET)
- How would you roll out a strict CSP to an existing app without breaking it? (Report-Only, collect violations, remove inline code, add nonces, enforce gradually, keep reporting)
