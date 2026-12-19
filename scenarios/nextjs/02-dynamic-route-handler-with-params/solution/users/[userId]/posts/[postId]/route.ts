/**
 * WHAT:  A nested dynamic route: GET one post that belongs to one user.
 * WHY:   Interviewers check that you know params are async strings, and that you
 *        separate "malformed id" (400) from "nothing found" (404).
 * HOW:
 *   1. Await `params` and convert both ids from string to number.
 *   2. Reject ids that are not integers with 400.
 *   3. Look up the user, then the post, and check the post belongs to the user.
 *   4. Return the post with 200.
 * EDGE CASES: "abc", "", "1.5", a real post under the wrong user, an unknown user.
 */
import { posts, users } from "../../../../db";

type Ctx = { params: Promise<{ userId: string; postId: string }> };

// Small helper so every error response has the same shape.
const fail = (status: number, error: string) => Response.json({ error }, { status });

export async function GET(_req: Request, { params }: Ctx) {
  // STEP 1: COMMON MISTAKE: forgetting `await`. In Next.js 15+ `params` is a Promise.
  const { userId, postId } = await params;

  // STEP 2: params are strings. Convert, then validate.
  // INTERVIEW TIP: Number("") is 0 and Number("1abc") is NaN, so check with Number.isInteger.
  const uid = Number(userId);
  const pid = Number(postId);
  if (!Number.isInteger(uid) || !Number.isInteger(pid) || userId === "" || postId === "") {
    return fail(400, "Ids must be numbers");
  }

  // STEP 3: the user must exist.
  const user = users.find((u) => u.id === uid);
  if (!user) return fail(404, "User not found");

  // STEP 4: the post must exist AND belong to this user.
  // COMMON MISTAKE: finding the post by id only leaks other users' posts under the wrong URL.
  const post = posts.find((p) => p.id === pid && p.userId === user.id);
  if (!post) return fail(404, "Post not found");

  // STEP 5: success. 200 is the default status.
  return Response.json(post);
}
