// Hand written HS256 JWT helpers. Use `createHmac` and `timingSafeEqual` from "node:crypto".
export const SECRET = process.env.JWT_SECRET ?? "dev-only-change-me-please-32-bytes";
export const COOKIE_NAME = "token";
export const TOKEN_TTL_SECONDS = 900; // 15 minutes

export interface JwtPayload {
  sub: string;
  name: string;
  role: "admin" | "user";
  iat: number; // seconds
  exp: number; // seconds
}

export type VerifyResult = { ok: true; payload: JwtPayload } | { ok: false; reason: string };

// Constant time string comparison.
export function safeEqual(a: string, b: string): boolean {
  // TODO: compare lengths first, then use timingSafeEqual on two Buffers.
  return a === b;
}

// Create "header.payload.signature".
export function signToken(
  user: { sub: string; name: string; role: "admin" | "user" },
  nowSeconds: number,
  secret: string = SECRET
): string {
  // TODO: base64url encode header and payload (with iat and exp), sign them with HMAC-SHA256.
  void user;
  void nowSeconds;
  void secret;
  return "";
}

// Check a token. Never throw: return { ok: false, reason } instead.
export function verifyToken(token: string, nowSeconds: number, secret: string = SECRET): VerifyResult {
  // TODO: split into 3 parts, check alg, recompute and compare the signature, then check exp.
  void token;
  void nowSeconds;
  void secret;
  return { ok: false, reason: "not implemented" };
}

// Shared clock: x-test-now (milliseconds) makes runs deterministic.
export function nowSeconds(req: Request): number {
  const raw = Number(req.headers.get("x-test-now"));
  const ms = raw > 0 && Number.isFinite(raw) ? raw : Date.now();
  return Math.floor(ms / 1000);
}
