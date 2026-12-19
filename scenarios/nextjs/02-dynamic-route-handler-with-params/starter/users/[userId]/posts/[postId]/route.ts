import { posts, users } from "../../../../db";

type Ctx = { params: Promise<{ userId: string; postId: string }> };

// GET /api/users/:userId/posts/:postId
export async function GET(_req: Request, { params }: Ctx) {
  // TODO: await params, convert both ids to numbers (400 if they are not integers).
  // Hint: Number("abc") is NaN, use Number.isInteger to check.
  // TODO: find the user (404 "User not found") and the post (404 "Post not found").
  // Hint: the post must also belong to that user: post.userId === user.id.
  void params;
  void posts;
  void users;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}
