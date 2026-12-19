# Login with cookie session and a protected page

**A cookie session** proves who you are with a random id stored in an httpOnly cookie. The server looks the id up on every request and decides what you may see.

## Analogy
A cloakroom ticket. You hand over your coat (log in with a password) and get a numbered ticket (the session cookie). The ticket means nothing by itself. The attendant (the server) looks it up on their list. Lose the ticket, or let the attendant cross it off (logout), and it stops working.

## Key points
- **Hash passwords** with a slow hash (scrypt, bcrypt, argon2) and a per-user salt. Compare with `timingSafeEqual`.
- Give **one error message** for wrong password and unknown email, and do the hashing either way, so attackers cannot learn which emails exist.
- Session id = **random, unguessable** (`randomBytes(32)`). Store only its **hash** on the server.
- Cookie flags: **`httpOnly`** (JavaScript cannot read it, limits XSS damage), **`SameSite=Lax`** (not sent on cross-site POSTs, limits CSRF), **`Secure`** (HTTPS only), `Path=/`, `Max-Age`.
- **Server-side sessions** can be ended at any time. Logout must delete the server session **and** the cookie.
- **Protect on the server.** A server component calls the session lookup and uses `redirect("/login")`. Hiding a link in the UI is not security.
- Use the **same helper** (`getCurrentUser`) in pages and API routes.
- Status codes: `400` malformed request, `401` not logged in or bad credentials, `403` logged in but not allowed.
- Never send the password hash to the browser.
- In Next.js 16 `cookies()` is **async**: `const jar = await cookies()`.
- Make logout a **POST** so another website cannot log you out with an image tag.

## What to say in the interview
"I use a server-side session. On login I verify the password against a scrypt hash, create a random session id, store its hash with an expiry, and send the raw id in an httpOnly, SameSite=Lax cookie, Secure in production. Every protected page and API calls one `getCurrentUser` helper. The dashboard is a server component that redirects to `/login` when there is no user, so the protected HTML is never sent. Logout deletes the session on the server and clears the cookie. Next I would add rate limiting and lockouts, CSRF tokens for state-changing forms, session rotation, and a real user table."

## Cookie session or JWT?
| | Cookie session (server state) | JWT (stateless) |
|---|---|---|
| Revoke / log out everywhere | Easy: delete the session | Hard: needs a deny list or short expiry |
| Server lookup per request | Yes (fast with a cache or Redis) | No, only a signature check |
| Scaling | Shared session store | Any server can verify |
| Size | Tiny cookie | Bigger token |
| Good default for a web app | Yes | Better for service-to-service |

## Common mistakes
- Storing or logging plain text passwords.
- Comparing with `===` (timing leak) or using a fast hash such as SHA-256 for passwords.
- Putting the token in `localStorage`, where any XSS can steal it.
- Checking login only in the browser (`useEffect`), so protected HTML is still sent.
- Clearing the cookie on logout but leaving the server session alive.
- Different error messages for "no such user" and "wrong password".
- Returning the user object with the password hash.
- Forgetting `await` on `cookies()`.
- Not setting `Secure` in production.

## Common follow-up questions
- How would you stop brute force attacks (rate limits, lockout, CAPTCHA)?
- How would you add CSRF tokens, and when is `SameSite` enough?
- How would you add roles and permissions?
- How would you protect all `/admin/*` routes at once (proxy or layout checks)?
- How would you add sign up, email verification and password reset?
