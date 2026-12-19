# Frontend security (XSS, CSRF, CSP, secrets)

You are doing a security review of a React/Next.js app before launch. It has a login (session or token based), a comment feature that shows user-written HTML-ish text, a profile page, third-party scripts (analytics, a chat widget), file uploads and an API on another subdomain. A penetration tester will check it next week.

## Task
Explain the main frontend threats and how you defend against each.

1. **XSS** (stored, reflected, DOM based): how it happens, where React protects you and where it does not, and the defences.
2. **CSRF**: how it works, why cookies make it possible, and the defences (SameSite, tokens, headers).
3. **CSP** and other **security headers**: what they do, a sample policy, and how to roll it out safely.
4. **Token and session storage**: cookies versus `localStorage`, `HttpOnly`, `Secure`, refresh tokens.
5. **Secrets**: what can and cannot be kept in frontend code and environment variables, and what to do instead.
6. Other risks: clickjacking, open redirects, third-party scripts and supply chain, CORS, dependency vulnerabilities, sensitive data in logs and storage.
7. Give a **checklist** you would run before release, and say what you would **monitor**.

## What a strong answer covers
- Defence in depth: no single control is enough.
- Precise understanding of what each mechanism does and does not stop.
- Realistic recommendations, not just a list of acronyms.
- The trust boundary: the browser is hostile territory and the server must validate everything.
