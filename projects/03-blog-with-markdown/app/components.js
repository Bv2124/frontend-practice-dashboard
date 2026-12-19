/**
 * WHAT:  Small shared server components: a list of post cards and a row of tag links.
 * WHY:   The home page and the tag page show the same cards. Share the component, not the code.
 * HOW:   Plain functions that receive data as props. No state, so they stay server components.
 */
import Link from "next/link";
import { formatDate } from "../lib/posts";

export function TagLinks({ tags }) {
  if (!tags.length) return null;
  return (
    <ul className="tags">
      {tags.map((tag) => (
        <li key={tag}>
          <Link href={`/tags/${tag}`}>#{tag}</Link>
        </li>
      ))}
    </ul>
  );
}

export function PostList({ posts }) {
  if (posts.length === 0) return <p className="muted">No posts yet.</p>;
  return posts.map((post) => (
    <div className="post-card" key={post.slug}>
      <h2>
        <Link href={`/posts/${post.slug}`}>{post.title}</Link>
      </h2>
      <p className="meta">
        {formatDate(post.date)} &middot; {post.readingMinutes} min read
      </p>
      <p>{post.summary}</p>
      <TagLinks tags={post.tags} />
    </div>
  ));
}
