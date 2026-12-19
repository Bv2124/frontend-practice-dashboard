/**
 * WHAT:  A pure "route guard" that decides if a request may continue, or where to redirect it.
 *        It models what a Next.js middleware (proxy.ts in Next 16) does for protected pages.
 * WHY:   Interviewers ask "how do you protect routes?" to check auth flow, role checks,
 *        redirect targets and security thinking (open redirects, expired sessions).
 * HOW:
 *   1. Keep the rules in a small table (prefix -> allowed roles).
 *   2. guard() is a pure function: (request, session, now) -> plain decision object.
 *   3. The real middleware only maps that object to NextResponse.next() or NextResponse.redirect().
 *   4. Because it is pure, it is trivial to unit test without a server.
 * EDGE CASES: expired session, "/administrator" vs "/admin", open redirect through ?next=,
 *             logged in user opening /login, query string kept in the return path.
 */
const assert = require("node:assert");

// STEP 1: the route table. First matching rule wins.
// Analogy: a building with badge readers. Each door lists which badges open it.
const RULES = [
  { prefix: "/admin", roles: ["admin"] },
  { prefix: "/dashboard", roles: ["user", "admin"] },
  { prefix: "/settings", roles: ["user", "admin"] },
];

// STEP 2: match on a whole path segment.
// COMMON MISTAKE: pathname.startsWith("/admin") also matches "/administrator".
function matchesPrefix(pathname, prefix) {
  return pathname === prefix || pathname.startsWith(prefix + "/");
}

// STEP 3: only follow local paths after login.
// INTERVIEW TIP: an unchecked ?next=https://evil.com is an "open redirect", a phishing helper.
function safeNext(target, fallback = "/dashboard") {
  if (typeof target !== "string") return fallback;
  // Must start with exactly one "/". "//host" and "/\host" are treated as external by browsers.
  const isLocal = target.startsWith("/") && !target.startsWith("//") && !target.startsWith("/\\");
  return isLocal ? target : fallback;
}

// STEP 4: a session is valid only when it exists AND has not expired.
function isSessionValid(session, now) {
  return session !== null && session !== undefined && session.expiresAt > now;
}

// Reads the `next` query parameter from a search string such as "?next=%2Fsettings".
function readNext(search) {
  return new URLSearchParams(search || "").get("next");
}

// STEP 5: the decision function.
function guard(request, session, now) {
  const { pathname, search = "" } = request;
  const loggedIn = isSessionValid(session, now);

  // Logged in users do not need the login page. Send them where they wanted to go.
  // This also avoids a confusing "login again" screen.
  if (pathname === "/login" && loggedIn) {
    return { action: "redirect", location: safeNext(readNext(search)), status: 307 };
  }

  // Find the rule for this path. No rule means the page is public.
  const rule = RULES.find((r) => matchesPrefix(pathname, r.prefix));
  if (!rule) return { action: "next" };

  // Protected page and no valid session: go to login and remember where we were.
  // COMMON MISTAKE: forgetting encodeURIComponent breaks paths that contain "?" or "&".
  if (!loggedIn) {
    const back = encodeURIComponent(pathname + search);
    return { action: "redirect", location: `/login?next=${back}`, status: 307 };
  }

  // Valid session but the role is not allowed (authorization, not authentication).
  // INTERVIEW TIP: 401 = "who are you?", 403 = "I know you, but no".
  if (!rule.roles.includes(session.role)) {
    return { action: "redirect", location: "/unauthorized", status: 307 };
  }

  return { action: "next" };
}

// ---- Checks (run with: node index.js) ----
const NOW = 1_000_000;
const user = { userId: "u1", role: "user", expiresAt: NOW + 60_000 };
const admin = { userId: "a1", role: "admin", expiresAt: NOW + 60_000 };
const expired = { userId: "u2", role: "admin", expiresAt: NOW - 1 };

// 1. Public pages are open to everybody.
const publicPage = guard({ pathname: "/about", search: "" }, null, NOW);
console.log("1. public page:", publicPage);
assert.deepStrictEqual(publicPage, { action: "next" });

// 2. Logged out on a protected page: redirect to login with the encoded return path.
const loggedOut = guard({ pathname: "/dashboard", search: "?tab=1" }, null, NOW);
console.log("2. dashboard, logged out:", loggedOut);
assert.deepStrictEqual(loggedOut, {
  action: "redirect",
  location: "/login?next=%2Fdashboard%3Ftab%3D1",
  status: 307,
});

// 3. A normal user is not allowed in /admin.
const wrongRole = guard({ pathname: "/admin/users", search: "" }, user, NOW);
console.log("3. admin as user:", wrongRole);
assert.deepStrictEqual(wrongRole, { action: "redirect", location: "/unauthorized", status: 307 });

// 4. An admin is allowed in /admin and in /dashboard.
console.log("4. admin as admin:", guard({ pathname: "/admin/users", search: "" }, admin, NOW));
assert.deepStrictEqual(guard({ pathname: "/admin/users", search: "" }, admin, NOW), { action: "next" });
assert.deepStrictEqual(guard({ pathname: "/dashboard", search: "" }, admin, NOW), { action: "next" });

// 5. An expired session counts as logged out, even for an admin.
const expiredResult = guard({ pathname: "/admin", search: "" }, expired, NOW);
console.log("5. expired session:", expiredResult.location);
assert.strictEqual(expiredResult.location, "/login?next=%2Fadmin");

// 6. Segment boundary: "/administrator" is public, "/admin" is not.
console.log("6. similar prefix:", guard({ pathname: "/administrator", search: "" }, null, NOW));
assert.deepStrictEqual(guard({ pathname: "/administrator", search: "" }, null, NOW), { action: "next" });
assert.strictEqual(matchesPrefix("/admin", "/admin"), true);
assert.strictEqual(matchesPrefix("/admin/x", "/admin"), true);
assert.strictEqual(matchesPrefix("/administrator", "/admin"), false);

// 7. Logged in users are bounced away from /login, using a safe `next`.
console.log("7. login while logged in:", guard({ pathname: "/login", search: "?next=%2Fsettings" }, user, NOW));
assert.strictEqual(guard({ pathname: "/login", search: "?next=%2Fsettings" }, user, NOW).location, "/settings");
assert.strictEqual(guard({ pathname: "/login", search: "" }, user, NOW).location, "/dashboard");
// A logged out visitor may see the login page.
assert.deepStrictEqual(guard({ pathname: "/login", search: "" }, null, NOW), { action: "next" });

// 8. Open redirect protection.
console.log("8. safeNext:", safeNext("//evil.com"), safeNext("https://evil.com"), safeNext("/settings"));
assert.strictEqual(safeNext("//evil.com"), "/dashboard");
assert.strictEqual(safeNext("/\\evil.com"), "/dashboard");
assert.strictEqual(safeNext("https://evil.com"), "/dashboard");
assert.strictEqual(safeNext(null), "/dashboard");
assert.strictEqual(safeNext("/settings?x=1"), "/settings?x=1");
assert.strictEqual(
  guard({ pathname: "/login", search: "?next=https%3A%2F%2Fevil.com" }, user, NOW).location,
  "/dashboard"
);

console.log("9. all checks passed");
