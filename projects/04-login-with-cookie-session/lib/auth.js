/**
 * WHAT:  All the authentication logic: users, password check, sessions and the session cookie.
 * WHY:   Interviewers ask "how does login work?" They want: hashed passwords, a random session id,
 *        an httpOnly cookie, a server-side session store, and the same check for pages and APIs.
 * HOW:
 *   1. USERS: a fixed list with scrypt password hashes (never plain text).
 *   2. login: check the password, create a random token, store its HASH in data/sessions.json,
 *      and send the token to the browser in an httpOnly cookie.
 *   3. getSessionUser: read the cookie, hash it, look it up, check it has not expired.
 *   4. logout: delete the session on the server AND clear the cookie.
 * EDGE CASES: wrong password, unknown email, expired session, tampered cookie, two requests at once.
 * DEMO LOGIN: demo@example.com / password123   (the hash below is computed from it at start-up).
 */
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

export const COOKIE_NAME = "session";
export const SESSION_SECONDS = 60 * 60; // one hour

// ---------------------------------------------------------------------------
// STEP 1: users and passwords
// ---------------------------------------------------------------------------
// COMMON MISTAKE: storing or comparing plain text passwords.
// scrypt is a slow hash on purpose, so guessing passwords is expensive.
// A fixed demo salt keeps this file simple. A real app uses a NEW random salt per user.
function hashPassword(password, salt) {
  return scryptSync(password, salt, 32);
}

const USERS = [
  {
    id: "u1",
    email: "demo@example.com",
    name: "Demo User",
    salt: "demo-salt-1",
    passwordHash: hashPassword("password123", "demo-salt-1"),
  },
];

// Returns the user when the email and password are right, otherwise null.
export function verifyCredentials(email, password) {
  const user = USERS.find((u) => u.email === String(email).trim().toLowerCase());
  // INTERVIEW TIP: when the email is unknown we still hash, so the response time does not
  // reveal which emails exist. We also use ONE error message for both failures.
  const candidate = hashPassword(String(password), user?.salt ?? "no-such-user");
  if (!user) return null;
  // timingSafeEqual compares in constant time. COMMON MISTAKE: using === (leaks timing).
  return timingSafeEqual(candidate, user.passwordHash) ? publicUser(user) : null;
}

// Never send the hash or salt to the browser.
const publicUser = ({ id, email, name }) => ({ id, email, name });

// ---------------------------------------------------------------------------
// STEP 2: the session store (a JSON file, so sessions survive a server restart)
// ---------------------------------------------------------------------------
const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "sessions.json");

let queue = Promise.resolve();
function exclusive(task) {
  const run = queue.then(task, task);
  queue = run.catch(() => {});
  return run;
}

async function readSessions() {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return {}; // first run, or the file was deleted
  }
}

async function writeSessions(sessions) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(sessions, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}

// We store the HASH of the token, never the token itself.
// WHY: if the file leaks, the attacker still cannot build a valid cookie from it.
const hashToken = (token) => createHash("sha256").update(token).digest("hex");

// Create a session and return the raw token (this is the only time it exists in plain form).
export function createSession(userId) {
  return exclusive(async () => {
    const token = randomBytes(32).toString("hex"); // 256 random bits: impossible to guess
    const sessions = await readSessions();
    const now = Date.now();
    // Housekeeping: drop expired sessions so the file does not grow forever.
    for (const [key, s] of Object.entries(sessions)) if (s.expiresAt < now) delete sessions[key];
    sessions[hashToken(token)] = { userId, expiresAt: now + SESSION_SECONDS * 1000 };
    await writeSessions(sessions);
    return token;
  });
}

export function destroySession(token) {
  return exclusive(async () => {
    const sessions = await readSessions();
    delete sessions[hashToken(token)];
    await writeSessions(sessions);
  });
}

// Look a token up. Returns the public user, or null when missing, unknown or expired.
export function userForToken(token) {
  if (!token) return Promise.resolve(null);
  return exclusive(async () => {
    const session = (await readSessions())[hashToken(token)];
    if (!session || session.expiresAt < Date.now()) return null;
    const user = USERS.find((u) => u.id === session.userId);
    return user ? publicUser(user) : null;
  });
}

// ---------------------------------------------------------------------------
// STEP 3: cookie settings
// ---------------------------------------------------------------------------
// httpOnly: JavaScript in the page cannot read the cookie (limits XSS damage).
// sameSite "lax": the browser does not send it on cross-site POSTs (limits CSRF).
// secure: only over HTTPS. We switch it on in production, localhost uses plain http.
export const cookieOptions = () => ({
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_SECONDS,
});
