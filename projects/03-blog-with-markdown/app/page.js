/**
 * WHAT:  The blog home page: all posts (newest first) and a cloud of tags.
 * WHY:   Shows a SERVER component that reads data directly. No useEffect, no loading spinner.
 * HOW:   The component is async, awaits the post list, and returns HTML that is ready to show.
 * INTERVIEW TIP: "Server components can read files or databases directly, and send zero JS for this page."
 */
import Link from "next/link";
import { listPosts, listTags } from "../lib/posts";
import { PostList } from "./components";

export const dynamic = "force-dynamic"; // re-read the folder on every request, so new posts appear at once

export default async function HomePage() {
  // STEP 1: load posts and tags in parallel. COMMON MISTAKE: awaiting them one after the other.
  const [posts, tags] = await Promise.all([listPosts(), listTags()]);

  return (
    <>
      <h1>Latest posts</h1>
      <p className="muted">Notes on frontend engineering.</p>
      <div className="tag-cloud tags">
        {tags.map(({ tag, count }) => (
          <Link key={tag} href={`/tags/${tag}`} className="chip">
            #{tag} ({count})
          </Link>
        ))}
      </div>
      <PostList posts={posts} />
    </>
  );
}
