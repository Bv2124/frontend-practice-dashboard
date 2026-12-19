# Middleware auth check as a pure function

Next.js **middleware** runs before a request reaches a page or an API route. Instead of coding against `NextRequest` directly, write the **decision logic as a pure function** that is easy to unit test, then (in a real app) wrap it in `middleware.ts`.

Implement `authMiddleware(request, now)` in `middleware.js`.

## Input
```js
{
  pathname: "/dashboard/settings",
  search: "?tab=profile",                 // "" when there is no query string
  cookies: { session: "42.user.2000000" },// may be empty
  headers: { authorization: "Bearer 42.user.2000000" } // lower case keys, may be empty
}
```
A **session token** looks like `userId.role.expiresAt` (`role` is `user` or `admin`, `expiresAt` is a millisecond timestamp). It is valid only if it has exactly 3 parts, a known role, a numeric `expiresAt`, and `expiresAt > now`. A token is read from the `session` cookie, or else from `Authorization: Bearer <token>`.

## Output (always one of these)
| Result | Shape |
|---|---|
| continue | `{ action: "next" }` or with forwarded headers `{ action: "next", headers: { "x-user-id": "42", "x-user-role": "user" } }` |
| redirect | `{ action: "redirect", location: "/login?from=%2Fdashboard", status: 307 }` |
| rewrite | `{ action: "rewrite", destination: "/not-found" }` |
| deny | `{ action: "deny", status: 401, error: "Authentication required" }` |

## Rules (first match wins)
1. `/_next/...` and `/favicon.ico` → `next` (no headers).
2. `/login` → with a valid session redirect to `/dashboard`, otherwise `next`.
3. `/api/public/...` → `next`. Other `/api/...`: no session → **deny 401**; `/api/admin/...` with role `user` → **deny 403** `"Admin only"`; otherwise `next` with the two `x-user-*` headers.
4. `/admin/...`: no session → redirect to login; role `user` → **rewrite** to `/not-found` (hide that the page exists); admin → `next` with headers.
5. `/dashboard/...` and `/account/...`: no session → **redirect 307** to `/login?from=<encodeURIComponent(pathname + search)>`; otherwise `next` with headers.
6. Everything else is public → `next`.

`/dashboard` itself and `/dashboard/x` are protected, but `/dashboardx` is **not**.

Run `node middleware.js`. The file contains 19 checks. The solution exits with code 0 only if every check passes.
