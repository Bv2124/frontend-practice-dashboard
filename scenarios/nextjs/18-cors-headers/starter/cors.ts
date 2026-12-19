// Allow list and helpers for CORS.
export const ALLOWED_ORIGINS = ["https://app.example.com", "https://admin.example.com"];
export const ALLOWED_METHODS = ["GET", "POST"];

export interface CorsDecision {
  allowed: boolean; // false only when an Origin header is present but not on the allow list
  headers: Record<string, string>; // headers to add to the response
}

export function evaluateCors(req: Request): CorsDecision {
  // TODO: read the Origin header.
  // - none: allowed, no CORS headers
  // - on the allow list: allowed, ACAO + Allow-Credentials + Vary
  // - otherwise: not allowed
  void req;
  return { allowed: true, headers: {} };
}
