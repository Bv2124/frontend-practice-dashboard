/**
 * WHAT:  GET /api/posts and GET /api/posts?tag=react  (post list as JSON, without the body).
 * WHY:   The pages read files directly, but a JSON API is handy for curl, tests and other clients.
 * HOW:   Call listPosts, drop the long markdown body, return the rest.
 */
import { listPosts } from "../../../lib/posts";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const tag = (req.nextUrl.searchParams.get("tag") ?? "").toLowerCase();
  const posts = await listPosts({ tag: tag || undefined });
  // Leave the body out: list responses should stay small.
  return Response.json(posts.map(({ body, ...summary }) => summary));
}
