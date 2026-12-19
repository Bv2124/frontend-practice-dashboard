// Shared in-memory data and a tiny auth helper. Already complete, you do not need to change it.
export interface Product {
  id: number;
  name: string;
  sku: string;
  price: number;
}

export interface Session {
  userId: number;
  role: "user" | "admin";
}

export const products: Product[] = [];
let nextId = 1;

export function newId(): number {
  return nextId++;
}

// Fake token store. In a real app this would be a signed cookie or JWT.
const tokens: Record<string, Session> = {
  "user-token": { userId: 1, role: "user" },
  "admin-token": { userId: 2, role: "admin" },
};

// Reads `Authorization: Bearer <token>` and returns the session, or null.
export function authenticate(req: Request): Session | null {
  const header = req.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  return tokens[token] ?? null;
}
