/**
 * WHAT:  Lists the posts that have one tag, at /tags/<tag>.
 * WHY:   A second dynamic route. It reuses the same list component as the home page.
 * HOW:   Read the tag from params, ask listPosts for matching posts, show a friendly empty state.
 */
import Link from "next/link";
import { listPosts } from "../../../lib/posts";
import { PostList } from "../../components";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { tag } = await params;
  return { title: `#${decodeURIComponent(tag)}` };
}

export default async function TagPage({ params }) {
  // STEP 1: read and normalise the tag from the URL. Tags are stored in lower case.
  const { tag } = await params;
  const name = decodeURIComponent(tag).toLowerCase();

  // STEP 2: filter on the server. An unknown tag is not an error, it is just an empty list.
  const posts = await listPosts({ tag: name });

  return (
    <>
      <h1>Posts tagged #{name}</h1>
      <p className="muted">
        <Link href="/">All posts</Link>
      </p>
      <PostList posts={posts} />
    </>
  );
}
