/**
 * WHAT:  A hand written HS256 JSON Web Token (JWT): sign, verify, and small shared helpers.
 * WHY:   Interviewers ask "how does a JWT work?" to see if you know it is signed (not encrypted),
 *        what is checked on every request (signature, algorithm, expiry) and how cookies carry it.
 * HOW:
 *   1. A token is three base64url parts joined by dots: header.payload.signature.
 *   2. signature = HMAC-SHA256(secret, "header.payload"), also base64url encoded.
 *   3. To verify, recompute the signature, compare in constant time, then check "exp".
 *   4. Anyone can READ the payload. Only the server can CREATE a valid signature.
 * EDGE CASES: wrong number of parts, bad JSON, alg "none", tampered payload, expired token,
 *             signatures of different length (timingSafeEqual throws on that).
 */
import { createHmac, timingSafeEqual } from "node:crypto";

// STEP 1: the secret. In real code it comes from an environment variable and is long and random.
// COMMON MISTAKE: committing a real secret to git, or using the word "secret".
export const SECRET = process.env.JWT_SECRET ?? "dev-only-change-me-please-32-bytes";
export const COOKIE_NAME = "token";
export const TOKEN_TTL_SECONDS = 900; // 15 minutes

export interface JwtPayload {
  sub: string; // subject: the user id
  name: string;
  role: "admin" | "user";
  iat: number; // issued at, seconds since the epoch
  exp: number; // expires at, seconds since the epoch
}

export type VerifyResult =
  | { ok: true; payload: JwtPayload }
  | { ok: false; reason: string };

// base64url = base64 with "-" and "_" instead of "+" and "/" and no "=" padding, safe in URLs and cookies.
const encode = (value: string | Buffer): string => Buffer.from(value).toString("base64url");
const decode = (value: string): string => Buffer.from(value, "base64url").toString("utf8");

// STEP 2: the signature of "header.payload".
function sign(data: string, secret: string): string {
  return createHmac("sha256", secret).update(data).digest("base64url");
}

// Constant time comparison.
// INTERVIEW TIP: a normal === stops at the first different character, which can leak timing.
export function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  // COMMON MISTAKE: timingSafeEqual throws when lengths differ, so check the length first.
  return left.length === right.length && timingSafeEqual(left, right);
}

// STEP 3: create a token. `nowSeconds` is passed in so tests do not depend on the real clock.
export function signToken(
  user: { sub: string; name: string; role: "admin" | "user" },
  nowSeconds: number,
  secret: string = SECRET
): string {
  const header = encode(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = encode(
    JSON.stringify({ ...user, iat: nowSeconds, exp: nowSeconds + TOKEN_TTL_SECONDS })
  );
  const data = `${header}.${payload}`;
  return `${data}.${sign(data, secret)}`;
}

// STEP 4: verify a token. Never throws: it returns a reason instead, so handlers can answer 401.
export function verifyToken(token: string, nowSeconds: number, secret: string = SECRET): VerifyResult {
  const parts = token.split(".");
  if (parts.length !== 3) return { ok: false, reason: "malformed token" };
  const [header, payload, signature] = parts;

  // Check the header first. COMMON MISTAKE: trusting the alg field. "none" tokens have no signature.
  let alg: unknown;
  try {
    alg = JSON.parse(decode(header)).alg;
  } catch {
    return { ok: false, reason: "malformed header" };
  }
  if (alg !== "HS256") return { ok: false, reason: "unsupported algorithm" };

  // Signature check over the ORIGINAL header.payload text (not a re-serialised copy).
  if (!safeEqual(signature, sign(`${header}.${payload}`, secret))) {
    return { ok: false, reason: "bad signature" };
  }

  // Only parse the payload after the signature is proven good.
  let claims: JwtPayload;
  try {
    claims = JSON.parse(decode(payload));
  } catch {
    return { ok: false, reason: "malformed payload" };
  }
  if (typeof claims.exp !== "number" || claims.exp <= nowSeconds) {
    return { ok: false, reason: "token expired" };
  }
  return { ok: true, payload: claims };
}

// Shared clock: the x-test-now header (milliseconds) makes runs deterministic.
// Real requests do not send it, so Date.now() is used.
export function nowSeconds(req: Request): number {
  const raw = Number(req.headers.get("x-test-now"));
  const ms = raw > 0 && Number.isFinite(raw) ? raw : Date.now();
  return Math.floor(ms / 1000);
}
