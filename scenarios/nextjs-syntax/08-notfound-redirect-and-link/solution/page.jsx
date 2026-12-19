/**
 * WHAT:  A post page that shows a post, sends old links elsewhere, and 404s unknown ids.
 * WHY:   notFound(), redirect() and <Link> are the everyday navigation tools of the App Router.
 *        Interviewers check you know that the first two work by THROWING.
 * HOW:
 *   1. File convention: app/posts/[id]/page.tsx (.jsx here for the test runner).
 *   2. Await params, then decide: redirect, not found, or render.
 *   3. Render the post with a <Link> back to the list (client side navigation, no full reload).
 * EDGE CASES: "old" is a moved URL, unknown ids such as "99" must 404.
 */
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

const posts = { 1: "Hello Next.js", 2: "Server Components" };

export default async function Page({ params }) {
  const { id } = await params;

  // STEP 1: a moved URL. redirect() sends the visitor to another path.
  // COMMON MISTAKE: wrapping redirect() in try/catch. It works by throwing, so the catch swallows it.
  if (id === "old") {
    redirect("/posts/1");
  }

  // STEP 2: an unknown id. notFound() stops rendering and shows the 404 page.
  // INTERVIEW TIP: you do not need `return notFound()`. The call throws, so nothing after it runs.
  const title = posts[id];
  if (!title) {
    notFound();
  }

  // STEP 3: normal render. <Link> renders an <a href> and navigates without a full page reload.
  // COMMON MISTAKE: a plain <a href="/posts"> works but reloads the whole page; use <Link>.
  return (
    <main>
      <h1>{title}</h1>
      <Link href="/posts">Back to all posts</Link>
    </main>
  );
}
