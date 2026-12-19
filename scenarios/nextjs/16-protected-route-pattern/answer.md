# Protected route pattern

**A protected route pattern decides, before a page renders, whether the visitor may see it, and otherwise redirects them.** In Next.js this runs in middleware (`proxy.ts` in Next.js 16) and checks a session cookie and a role.

## Analogy
**Badge readers on office doors.** The lobby is open to everyone. A reader checks that the badge is real and not expired (authentication), then whether this badge opens this door (authorization). A visitor without a badge is sent to reception and remembers which door they wanted.

## Key points
- Separate **authentication** (who are you, is the session valid and not expired) from **authorization** (may this role enter).
- Middleware runs before the route and can `NextResponse.next()`, `NextResponse.redirect()` or `rewrite()`. Use `config.matcher` to run it only on the paths you need.
- Put the decision in a **pure function**. Middleware becomes a thin adapter that is easy to unit test.
- Redirect logged out users to `/login?next=<original path>` and send them back after login. Encode the value.
- Validate `next`: only local paths. Otherwise you create an **open redirect**.
- Match prefixes on whole segments.
- Middleware is a **first line of defence, not the only one**. Check again close to the data: in Server Components, Server Actions and Route Handlers (a data access layer). Middleware can be bypassed by bugs, by a matcher that misses a path, and (as in a past Next.js vulnerability) by crafted headers.
- Edge runtime limits: no Node APIs, so verify tokens with Web Crypto or a library such as `jose`. Do not call a database on every request.
- Return `401` for API requests without a session and `403` when the role is wrong. Pages usually redirect.
- Sessions can be a signed cookie (JWT) or an opaque id stored in a database. Cookie flags: `HttpOnly`, `Secure`, `SameSite`.

## Example (middleware as a thin adapter)

```ts
// middleware.ts  (named proxy.ts in Next.js 16)
import { NextRequest, NextResponse } from "next/server";
import { guard } from "./lib/guard"; // the pure function from this exercise
import { readSession } from "./lib/session";

export async function middleware(req: NextRequest) {
  const session = await readSession(req.cookies.get("session")?.value);
  const decision = guard(
    { pathname: req.nextUrl.pathname, search: req.nextUrl.search },
    session,
    Date.now()
  );
  if (decision.action === "redirect") {
    return NextResponse.redirect(new URL(decision.location, req.url), decision.status);
  }
  return NextResponse.next();
}

// Skip static files and images so middleware only runs where it matters.
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
```

## Decision flow

```mermaid
flowchart TD
  A[Request] --> B{Protected path?}
  B -->|No| N[next]
  B -->|Yes| C{Valid session?}
  C -->|No| L[redirect to /login?next=path]
  C -->|Yes| D{Role allowed?}
  D -->|No| U[redirect to /unauthorized]
  D -->|Yes| N
```

## What to say in the interview
"I put the access rules in a pure function that takes the request, the session and the current time and returns next or a redirect. Middleware reads the session cookie and applies that decision. Logged out users go to login with an encoded `next` that I validate, wrong roles go to an unauthorized page. I do not rely on middleware alone: Server Components and actions re-check the session next to the data."

## Common mistakes
- `startsWith("/admin")` matching `/administrator`.
- Trusting `?next=` and redirecting anywhere (open redirect).
- Forgetting session expiry.
- Only hiding links in the UI and not protecting the route or the API.
- Checking auth only in middleware and not in the data layer.
- Redirecting `/login` to itself for logged out users (redirect loop).

## Common follow-up questions
- How do you protect API routes and Server Actions?
- How do you implement role based access control with permissions instead of one role?
- What is the difference between session cookies and JWTs?
- How would you do a logout and revoke a session?
