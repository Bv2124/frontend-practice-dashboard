import { NextRequest, NextResponse } from "next/server";

// File convention: app/api/preferences/route.ts  ->  /api/preferences
const THEMES = ["light", "dark"];

// GET /api/preferences -> tell the client which theme cookie it sent
export async function GET(req: NextRequest) {
  // TODO: read the cookie:  const theme = req.cookies.get("theme")?.value ?? "light";
  // TODO: return { theme } as JSON.
  void req;
  return NextResponse.json({ error: "Not implemented" }, { status: 501 });
}

// POST /api/preferences   body: { "theme": "dark" } -> remember it in a cookie
export async function POST(req: NextRequest) {
  // TODO: const { theme } = await req.json();
  // TODO: if THEMES does not include theme -> return NextResponse.json({ error: "theme must be light or dark" }, { status: 400 }).
  // TODO: const res = NextResponse.json({ theme });
  // TODO: res.cookies.set("theme", theme, { path: "/", maxAge: 60 * 60 * 24 * 365 });  then return res.
  void req;
  void THEMES;
  return NextResponse.json({ error: "Not implemented" }, { status: 501 });
}
