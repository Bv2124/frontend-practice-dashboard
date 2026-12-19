/**
 * WHAT:  GET /api/posts/:slug  (one post as JSON, including the markdown body).
 * WHY:   Shows a dynamic route handler with a proper 404.
 */
import { getPost } from "../../../../lib/posts";

export const dynamic = "force-dynamic";

export async function GET(_req, { params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  return post ? Response.json(post) : Response.json({ error: "Post not found" }, { status: 404 });
}
