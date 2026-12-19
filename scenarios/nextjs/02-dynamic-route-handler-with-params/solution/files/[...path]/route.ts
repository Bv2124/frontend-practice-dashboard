/**
 * WHAT:  A catch-all route: /api/files/a/b/c.txt arrives as path = ["a", "b", "c.txt"].
 * WHY:   Interviewers ask about [id] vs [...slug] vs [[...slug]] and about trusting URL input.
 * HOW:
 *   1. Await params, get the string array.
 *   2. Reject traversal segments ("..").
 *   3. Return the joined path, the segment count and the file extension.
 * EDGE CASES: single segment, no extension, ".." anywhere in the path.
 */
type Ctx = { params: Promise<{ path: string[] }> };

export async function GET(_req: Request, { params }: Ctx) {
  // STEP 1: a catch-all param is an array of strings (analogy: a trail of breadcrumbs).
  const { path: segments } = await params;

  // STEP 2: never trust URL segments when you might touch the file system.
  // COMMON MISTAKE: joining segments into a disk path without checking for "..".
  if (segments.some((s) => s === "..")) {
    return Response.json({ error: "Invalid path" }, { status: 400 });
  }

  // STEP 3: the extension is the text after the last dot of the LAST segment.
  const last = segments[segments.length - 1] ?? "";
  const dot = last.lastIndexOf(".");
  const extension = dot > 0 ? last.slice(dot + 1) : null;

  // INTERVIEW TIP: [[...path]] (double brackets) would also match /api/files, with path undefined.
  return Response.json({ path: segments.join("/"), segments: segments.length, extension });
}
