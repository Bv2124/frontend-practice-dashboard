/**
 * Implement authMiddleware(request, now). Read question.md for the rules.
 * It must return one of:
 *   { action: "next" }  or  { action: "next", headers: { "x-user-id": ..., "x-user-role": ... } }
 *   { action: "redirect", location, status: 307 }
 *   { action: "rewrite", destination }
 *   { action: "deny", status, error }
 * Run it with: node middleware.js
 */
const assert = require("node:assert");

// TODO: write parseSession(request, now) -> { userId, role } or null.
// Hint: token = request.cookies.session or the Authorization Bearer value.
// Hint: split on "." into 3 parts, role must be "user" or "admin", expiresAt must be > now.

// TODO: write isUnder(pathname, prefix): true for "/admin" and "/admin/x", false for "/administrator".

function authMiddleware(request, now = Date.now()) {
  // TODO: apply the rules in order: static files, /login, /api, /admin, /dashboard + /account, default.
  void request;
  void now;
  return undefined;
}

// ---------------------------------------------------------------------------------------------
// Checks (the real list has 19, these are the first few). They print PASS or FAIL, they never throw.
// ---------------------------------------------------------------------------------------------
const NOW = 1_000_000;
const USER = "42.user.2000000";

const req = (pathname, { search = "", session } = {}) => ({
  pathname,
  search,
  cookies: session ? { session } : {},
  headers: {},
});

const checks = [
  ["public home page", req("/"), { action: "next" }],
  ["dashboard without session", req("/dashboard"), { action: "redirect", location: "/login?from=%2Fdashboard", status: 307 }],
  ["dashboard with a valid user", req("/dashboard", { session: USER }), { action: "next", headers: { "x-user-id": "42", "x-user-role": "user" } }],
  ["lookalike prefix is public", req("/dashboardx"), { action: "next" }],
  ["admin page as user is rewritten", req("/admin/users", { session: USER }), { action: "rewrite", destination: "/not-found" }],
  ["api without session", req("/api/orders"), { action: "deny", status: 401, error: "Authentication required" }],
];

checks.forEach(([name, request, expected], i) => {
  let ok = false;
  try {
    assert.deepStrictEqual(authMiddleware(request, NOW), expected);
    ok = true;
  } catch {
    ok = false;
  }
  console.log(`${i + 1}. ${ok ? "PASS" : "FAIL"} ${name}`);
});

module.exports = { authMiddleware };
