# Middleware auth check as a pure function

**Middleware is code that runs on every matching request before the route, and it can continue, redirect, rewrite or respond directly.** Putting the decision in a pure function makes the rules testable without a server.

## Analogy
A **security desk in a lobby**. The guard looks at your badge and the floor you want, then does one of four things: wave you through, walk you to the sign-in counter (redirect), quietly send you to a different, harmless room (rewrite), or stop you at the door (deny).

## Key points
- `middleware.ts` lives at the project root (or `src/`) and uses a `matcher` to limit which paths it runs on. Newer Next.js versions also support the `proxy` file name for the same purpose.
- The four outcomes map to `NextResponse.next()`, `NextResponse.redirect(url)`, `NextResponse.rewrite(url)` and `new NextResponse(body, { status })`.
- **Redirect** changes the URL in the browser. **Rewrite** keeps the URL but serves other content. **Deny** answers directly, which suits APIs (401/403 JSON) more than pages.
- Forward trusted data to the route with request headers (`x-user-id`), and strip any such headers the client sent.
- Match prefixes with `path === prefix || path.startsWith(prefix + "/")`, not a bare `startsWith`.
- Keep middleware **fast and light**: it runs on every request, usually on the Edge runtime, so avoid heavy libraries and database calls. Verify a signed cookie or JWT, do not hit a database.
- Middleware is a **first line of defence**, not the only one. Check authorization again in route handlers, server actions and data access code.
- Pass `now` (or a clock) as an argument so expiry logic is deterministic in tests.

```ts
// middleware.ts, a thin adapter around the pure function
export function middleware(req: NextRequest) {
  const d = authMiddleware({ pathname: req.nextUrl.pathname, search: req.nextUrl.search,
    cookies: { session: req.cookies.get("session")?.value }, headers: { authorization: req.headers.get("authorization") ?? undefined } }, Date.now());
  if (d.action === "redirect") return NextResponse.redirect(new URL(d.location, req.url), d.status);
  if (d.action === "rewrite") return NextResponse.rewrite(new URL(d.destination, req.url));
  if (d.action === "deny") return NextResponse.json({ error: d.error }, { status: d.status });
  return NextResponse.next();
}
export const config = { matcher: ["/((?!_next/static|favicon.ico).*)"] };
```

## What to say in the interview
"I separate the decision from the framework: a pure function takes the path, cookies and headers and returns next, redirect, rewrite or deny. That is trivial to unit test, including expiry, because the clock is injected. The middleware file just adapts it to `NextResponse`. I redirect pages to login with a return URL, return 401 or 403 JSON for APIs, and I still re-check permissions in the data layer because middleware alone is not a security boundary."

## Common mistakes
- `startsWith("/admin")` also matches `/administrator-guide`.
- Putting database queries or heavy libraries in middleware.
- Relying only on middleware for security, or on a client side redirect.
- Redirect loops, for example protecting `/login` itself.
- Not encoding the `from` parameter, which breaks URLs that already contain `?` or `&`.
- Trusting an `x-user-id` header that came from the client.

## Common follow-up questions
- Edge runtime vs Node runtime: what changes for middleware?
- Redirect vs rewrite, and which status code does a redirect use (307 vs 308 vs 302)?
- How do you scope middleware with `matcher`?
- How would you handle role based access beyond two roles?
