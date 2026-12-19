# Protected routes (React Router in Sandpack)

Some pages must only be visible to a logged in user. Build a route guard with **React Router v6** and a fake auth context.

The app runs inside a `MemoryRouter` (the Sandpack preview has no address bar), so use the **navigation links** to move around.

## Pages
| Path | Access |
|---|---|
| `/` | public (Home) |
| `/login` | public |
| `/dashboard` | **protected** |
| `/settings` | **protected** |
| anything else | public 404 page |

## Requirements
1. `auth.js` gives you `AuthProvider` and `useAuth()` returning `{ user, loading, login, logout }`. It is already written. `loading` is `true` for a moment while a saved session is restored.
2. Implement `ProtectedRoute` as a **layout route** (renders `<Outlet />` for allowed users).
3. A logged out visitor who opens `/dashboard` is redirected to `/login` (use `replace`) and the login page tells them which page they came from.
4. After logging in, send them back to the page they originally wanted (default `/dashboard`).
5. While `loading` is true show `Checking session...` instead of redirecting.
6. The nav shows **Log in** when logged out and **Log out (name)** when logged in. Logging out returns to `/`.
7. A logged in user who opens `/login` is sent straight to the dashboard.

## Expected behaviour
| Action | Result |
|---|---|
| Click **Dashboard** while logged out | login page: "Please log in to view /dashboard" |
| Log in as `sam` | back on the Dashboard, greeting "Hello, sam" |
| Click **Log out** | Home page, Dashboard link now redirects again |

> Files to edit: `ProtectedRoute.js`, `App.js` (wrap the private routes) and `Login.js` (go back to where the user came from).
