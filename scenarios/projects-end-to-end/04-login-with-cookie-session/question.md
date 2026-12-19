# Login with cookie session and a protected page

Build a login flow end to end in **60 minutes**: log in, stay logged in with a cookie, see a protected page, log out.

## Requirements
1. `POST /api/login` with `{ email, password }`. On success it sets a **session cookie** and returns the user.
2. Passwords are **hashed**. Wrong password and unknown email give the **same** `401` message.
3. The cookie holds a **random session id**. The session lives on the server (a JSON file here), so you can end it at any time.
4. Cookie flags: **httpOnly**, **SameSite=Lax**, **Secure** in production, a lifetime of one hour.
5. `GET /api/me` returns the current user, or `401` when nobody is logged in.
6. A `/login` page with a form (disabled button while sending, a clear error message).
7. A protected `/dashboard` page. A visitor who is not logged in is **redirected** to `/login` **on the server**, so the protected HTML is never sent.
8. `POST /api/logout` deletes the server session **and** the cookie.
9. No database, no external service. Use one demo user: `demo@example.com` / `password123`.

## Expected behaviour
| Request | Result |
|---|---|
| `POST /api/login` with the right credentials | `200`, `Set-Cookie: session=...; HttpOnly; SameSite=lax` |
| `POST /api/login` with a wrong password | `401` `Invalid email or password` |
| `POST /api/login` with unknown email | `401`, the same message |
| `POST /api/login` with no password | `400` |
| `GET /api/me` without a cookie | `401` |
| `GET /api/me` with the cookie | `200`, the user (never the hash) |
| `GET /dashboard` without a cookie | redirect to `/login` |
| `GET /dashboard` with the cookie | `200`, the welcome page |
| `POST /api/logout`, then `GET /api/me` with the old cookie | `204`, then `401` |

## How to practise
- Try it in your own editor first, using the plan in `projects/04-login-with-cookie-session/README.md` as a time budget (read only the timeline, not the code).
- Then use **Install & Run** on the *Try it* tab to run the reference solution, and compare.
