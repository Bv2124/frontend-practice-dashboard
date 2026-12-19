/**
 * WHAT:  A pure auth decision function for Next.js middleware: given a request-like
 *        object, it returns next / redirect / rewrite / deny. No I/O, no globals.
 * WHY:   Interviewers ask how you protect routes, and whether the logic is testable.
 *        A pure function can be unit tested without starting Next.js.
 * HOW:
 *   1. parseSession() reads the cookie or Bearer token and validates it against `now`.
 *   2. isUnder() matches a path prefix safely (so /dashboardx is not /dashboard).
 *   3. authMiddleware() applies the rules in order: static, /login, /api, /admin, protected pages.
 *   4. The checks at the bottom assert every rule. The process exits 0 only if all pass.
 * EDGE CASES: expired token, malformed token, lookalike prefix, query string in the
 *             return URL, user vs admin, cookie vs Bearer header.
 */
const assert = require("node:assert");

const ROLES = ["user", "admin"];

// Safe prefix match. COMMON MISTAKE: pathname.startsWith("/admin") also matches "/administrator".
function isUnder(pathname, prefix) {
  return pathname === prefix || pathname.startsWith(prefix + "/");
}

// STEP 1: turn a request into a session object, or null when there is no valid session.
// Token format: "userId.role.expiresAt". Analogy: a wristband with an expiry time on it.
function parseSession(request, now) {
  const bearer = (request.headers?.authorization ?? "").replace(/^Bearer /, "");
  const token = request.cookies?.session || bearer;
  if (!token) return null;

  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const [userId, role, expiresAt] = parts;
  const exp = Number(expiresAt);
  if (!userId || !ROLES.includes(role)) return null;
  if (!Number.isFinite(exp) || exp <= now) return null; // expired or garbage
  return { userId, role };
}

// Headers the real middleware would forward to the route.
// INTERVIEW TIP: strip any x-user-* headers the CLIENT sent, only trust the ones you set.
function forward(session) {
  return { action: "next", headers: { "x-user-id": session.userId, "x-user-role": session.role } };
}

// Redirect to the login page and remember where the user wanted to go.
function toLogin(request) {
  const from = encodeURIComponent(request.pathname + (request.search ?? ""));
  return { action: "redirect", location: `/login?from=${from}`, status: 307 };
}

function authMiddleware(request, now = Date.now()) {
  const { pathname } = request;
  const session = parseSession(request, now);

  // STEP 2: static files never need auth.
  if (isUnder(pathname, "/_next") || pathname === "/favicon.ico") return { action: "next" };

  // STEP 3: /login. Signed in users do not need it. Never protect it (redirect loop!).
  if (pathname === "/login") {
    return session ? { action: "redirect", location: "/dashboard", status: 307 } : { action: "next" };
  }

  // STEP 4: API routes answer with JSON status codes, not redirects.
  if (isUnder(pathname, "/api")) {
    if (isUnder(pathname, "/api/public")) return { action: "next" };
    if (!session) return { action: "deny", status: 401, error: "Authentication required" };
    if (isUnder(pathname, "/api/admin") && session.role !== "admin") {
      return { action: "deny", status: 403, error: "Admin only" };
    }
    return forward(session);
  }

  // STEP 5: admin pages. A normal user gets a REWRITE to the not-found page,
  // so the URL stays the same and the page's existence is not revealed.
  if (isUnder(pathname, "/admin")) {
    if (!session) return toLogin(request);
    if (session.role !== "admin") return { action: "rewrite", destination: "/not-found" };
    return forward(session);
  }

  // STEP 6: other protected pages redirect anonymous visitors to login.
  if (isUnder(pathname, "/dashboard") || isUnder(pathname, "/account")) {
    return session ? forward(session) : toLogin(request);
  }

  // STEP 7: everything else is public.
  return { action: "next" };
}

// ---------------------------------------------------------------------------------------------
// Checks. A fixed `now` keeps the output deterministic.
// ---------------------------------------------------------------------------------------------
const NOW = 1_000_000;
const USER = "42.user.2000000"; // valid until 2,000,000
const ADMIN = "1.admin.2000000";
const EXPIRED = "42.user.500000"; // expired before NOW

// Small request builder so the table below stays readable.
const req = (pathname, { search = "", session, bearer } = {}) => ({
  pathname,
  search,
  cookies: session ? { session } : {},
  headers: bearer ? { authorization: `Bearer ${bearer}` } : {},
});

const NEXT = { action: "next" };
const asUser = { action: "next", headers: { "x-user-id": "42", "x-user-role": "user" } };
const asAdmin = { action: "next", headers: { "x-user-id": "1", "x-user-role": "admin" } };
const toLoginFor = (from) => ({ action: "redirect", location: `/login?from=${from}`, status: 307 });

const checks = [
  ["public home page", req("/"), NEXT],
  ["static asset", req("/_next/static/app.js"), NEXT],
  ["favicon", req("/favicon.ico"), NEXT],
  ["dashboard without session", req("/dashboard"), toLoginFor("%2Fdashboard")],
  ["nested page keeps the query string", req("/dashboard/settings", { search: "?tab=profile" }), toLoginFor("%2Fdashboard%2Fsettings%3Ftab%3Dprofile")],
  ["dashboard with a valid user", req("/dashboard", { session: USER }), asUser],
  ["dashboard with an expired token", req("/dashboard", { session: EXPIRED }), toLoginFor("%2Fdashboard")],
  ["dashboard with a malformed token", req("/dashboard", { session: "garbage" }), toLoginFor("%2Fdashboard")],
  ["lookalike prefix is public", req("/dashboardx"), NEXT],
  ["login while signed in", req("/login", { session: USER }), { action: "redirect", location: "/dashboard", status: 307 }],
  ["login while signed out", req("/login"), NEXT],
  ["admin page without session", req("/admin/users"), toLoginFor("%2Fadmin%2Fusers")],
  ["admin page as user is rewritten", req("/admin/users", { session: USER }), { action: "rewrite", destination: "/not-found" }],
  ["admin page as admin", req("/admin/users", { session: ADMIN }), asAdmin],
  ["api without session", req("/api/orders"), { action: "deny", status: 401, error: "Authentication required" }],
  ["api with Bearer token", req("/api/orders", { bearer: USER }), asUser],
  ["public api", req("/api/public/health"), NEXT],
  ["admin api as user", req("/api/admin/stats", { session: USER }), { action: "deny", status: 403, error: "Admin only" }],
  ["admin api as admin", req("/api/admin/stats", { session: ADMIN }), asAdmin],
];

// STEP 8: run every check. assert throws on the first wrong answer, which fails the run.
checks.forEach(([name, request, expected], i) => {
  assert.deepStrictEqual(authMiddleware(request, NOW), expected, `check failed: ${name}`);
  console.log(`${i + 1}. PASS ${name}`);
});
console.log(`All ${checks.length} checks passed`);

module.exports = { authMiddleware };
