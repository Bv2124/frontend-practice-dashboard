type Ctx = { params: Promise<{ path: string[] }> };

// GET /api/files/* -> describe the requested path
export async function GET(_req: Request, { params }: Ctx) {
  // TODO: await params. `path` is an array of segments, e.g. ["docs", "guide", "intro.md"].
  // TODO: answer 400 { error: "Invalid path" } when any segment is "..".
  // TODO: return { path: segments.join("/"), segments: segments.length, extension } with 200.
  // Hint: extension is the text after the last "." of the last segment, or null.
  void params;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}
