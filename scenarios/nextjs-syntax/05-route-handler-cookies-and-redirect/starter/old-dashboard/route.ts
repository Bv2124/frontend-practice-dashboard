import { NextRequest, NextResponse } from "next/server";

// File convention: app/api/old-dashboard/route.ts  ->  /api/old-dashboard
// This old URL should send visitors to /dashboard.
export async function GET(req: NextRequest) {
  // TODO: return NextResponse.redirect(new URL("/dashboard", req.url));
  //       (the default status is 307, the new `Location` header is the absolute URL)
  void req;
  return NextResponse.json({ error: "Not implemented" }, { status: 501 });
}
