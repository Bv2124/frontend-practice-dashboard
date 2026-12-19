# Route handler: cookies and redirect

**In a route handler you read cookies from `req.cookies`, set them on the response with `res.cookies.set(...)`, and redirect with `NextResponse.redirect(absoluteUrl)`.**
A cookie is a small value the browser stores and sends back automatically with every request to your site.

## Analogy
A cookie is a **coat-check ticket**: the server hands it over (`Set-Cookie`), the browser keeps it, and shows it every visit (`Cookie` header) so the server remembers who you are. A redirect is a **"we moved" sign** on the old door pointing to the new address.

## Key points
- `req.cookies.get("theme")` returns `{ name, value }` or `undefined`: use `?.value`.
- Set with `res.cookies.set(name, value, options)` on a response object you return. This writes the `Set-Cookie` header.
- Options: `path`, `maxAge` (seconds), `httpOnly`, `secure`, `sameSite`. Auth cookies should be `httpOnly` and `secure`.
- `cookies()` from `next/headers` (async in current Next.js) also works in real handlers; `req.cookies` is the plain, always-safe option.
- Redirect: `NextResponse.redirect(new URL("/path", req.url))`. The URL must be absolute. Default status **307** (temporary); pass `{ status: 308 }` for permanent. Both keep the HTTP method.
- Inside pages and Server Actions use `redirect()` from `next/navigation` instead; it works by throwing.

## Syntax cheat sheet
```ts
// app/api/preferences/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  return NextResponse.json({ theme: req.cookies.get("theme")?.value ?? "light" });
}

export async function POST(req: NextRequest) {
  const { theme } = await req.json();
  const res = NextResponse.json({ theme });
  res.cookies.set("theme", theme, { path: "/", maxAge: 60 * 60 * 24 * 365 });
  return res;
}
```
```ts
// app/api/old-dashboard/route.ts
export async function GET(req: NextRequest) {
  return NextResponse.redirect(new URL("/dashboard", req.url));
}
```
Why: the cookie is part of the HTTP response, so you set it on the response you return, and a redirect is just a 3xx response with a `Location` header.

## What to say in the interview
"I read incoming cookies from `req.cookies`, and set cookies on the `NextResponse` I return, with `path`, `maxAge` and, for anything sensitive, `httpOnly`, `secure` and `sameSite`. For redirects I return `NextResponse.redirect` with an absolute URL, 307 by default and 308 when the move is permanent."

## Common mistakes
- `req.cookies.get("x").value` without `?.` (crashes when the cookie is missing).
- Setting the cookie on the request, or after returning.
- Passing a relative URL to `NextResponse.redirect`.
- Saving unvalidated values in a cookie.
- Putting secrets in a cookie without `httpOnly`.

## Common follow-up questions
- What is the difference between `httpOnly`, `secure` and `sameSite`?
- 307 vs 308 vs 301 vs 302: what changes for a POST?
- How would you delete a cookie? (`res.cookies.delete("theme")`)
