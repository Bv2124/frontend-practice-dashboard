# Login with cookie session and a protected page (Next.js + route handlers)

A complete reference solution. One demo user, sessions stored in `data/sessions.json` (created on first login). No database, no external service.

```bash
npm install
npm run dev      # http://localhost:3000 (or the PORT you set)
```

Demo login: `demo@example.com` / `password123`

## 60-minute interview plan
| Minutes | What to build | What to say out loud |
|---|---|---|
| 0 to 5 | Clarify: "cookie session or JWT?", "sign up needed?", "how long should a session last?". Create the Next.js app. | "I will use a server-side session and an httpOnly cookie. One demo user, no sign-up." |
| 5 to 15 | `lib/auth.js`: users with hashed passwords, `verifyCredentials`. | "Passwords are hashed with a slow hash (scrypt). I never store or log plain text." |
| 15 to 25 | Session store: `createSession`, `userForToken`, `destroySession`. | "The cookie holds a random id. The server keeps the session, so I can end it at any time." |
| 25 to 40 | `POST /api/login`, `POST /api/logout`, `GET /api/me`, cookie options. | "httpOnly hides it from JavaScript, SameSite=Lax helps against CSRF, Secure in production. 400 bad input, 401 bad credentials." |
| 40 to 50 | `/login` form, `/dashboard` protected page with `redirect("/login")`. | "The check runs on the server, so protected HTML is never sent to a visitor." |
| 50 to 60 | Logout button, error states, trade-offs. | "Next: rate limiting, CSRF tokens for other methods, password reset, a real user table, session rotation." |

## Files
- `lib/auth.js` users, password check, session store, cookie options
- `lib/session.js` `getCurrentUser()` shared by pages and APIs
- `app/api/login/route.js` check credentials and set the cookie
- `app/api/logout/route.js` delete the session and the cookie
- `app/api/me/route.js` protected API (401 when logged out)
- `app/login/page.js` and `app/login/login-form.js` the login page and its client form
- `app/dashboard/page.js` and `app/dashboard/logout-button.js` the protected page and the logout button
- `app/page.js` redirects `/` to `/dashboard`

## Try it with curl
```bash
curl -i -c jar.txt -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d '{"email":"demo@example.com","password":"password123"}'
curl -b jar.txt http://localhost:3000/api/me
curl -i -b jar.txt http://localhost:3000/dashboard
curl -b jar.txt -X POST http://localhost:3000/api/logout
```
