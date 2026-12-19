/**
 * Protected route pattern: starter.
 * Fill in the functions marked with TODO. The demo at the bottom prints what you return.
 */

// Route table: first matching rule wins. Roles that may enter each prefix.
const RULES = [
  { prefix: "/admin", roles: ["admin"] },
  { prefix: "/dashboard", roles: ["user", "admin"] },
  { prefix: "/settings", roles: ["user", "admin"] },
];

// Does `pathname` equal `prefix` or live below it ("/admin" and "/admin/users", not "/administrator")?
function matchesPrefix(pathname, prefix) {
  // TODO: compare on a whole segment boundary.
  return undefined;
}

// Accept only local paths. Return `fallback` for anything else.
function safeNext(target, fallback = "/dashboard") {
  // TODO: allow "/x/y", reject "//evil.com", "/\\evil.com", "https://evil.com" and null.
  return fallback;
}

// A session is valid when it exists and has not expired.
function isSessionValid(session, now) {
  // TODO: check for null and compare expiresAt with now.
  return false;
}

// The decision function. Pure: same input, same output.
function guard(request, session, now) {
  // TODO: 1. /login with valid session -> redirect to safeNext(next param).
  // TODO: 2. find the rule for the path; no rule -> { action: "next" }.
  // TODO: 3. no valid session -> redirect to /login?next=...
  // TODO: 4. wrong role -> redirect to /unauthorized; else { action: "next" }.
  return undefined;
}

// ---- Demo: prints labelled results ----
const NOW = 1_000_000;
const user = { userId: "u1", role: "user", expiresAt: NOW + 60_000 };
const admin = { userId: "a1", role: "admin", expiresAt: NOW + 60_000 };

console.log("1. public page:", guard({ pathname: "/about", search: "" }, null, NOW));
console.log("2. dashboard, logged out:", guard({ pathname: "/dashboard", search: "?tab=1" }, null, NOW));
console.log("3. admin as user:", guard({ pathname: "/admin/users", search: "" }, user, NOW));
console.log("4. admin as admin:", guard({ pathname: "/admin/users", search: "" }, admin, NOW));
console.log("5. safeNext:", safeNext("//evil.com"), safeNext("/settings"));
