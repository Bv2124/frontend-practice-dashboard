/**
 * WHAT:  One blog post page at /posts/<slug> (a dynamic route).
 * WHY:   Dynamic routes, 404 handling and per-page metadata are the core of this exercise.
 * HOW:
 *   1. The folder name [slug] makes the URL part a variable. Next passes it in `params`.
 *   2. getPost(slug) returns null for unknown slugs, then we call notFound() to show the 404 page.
 *   3. generateStaticParams lists the known slugs so a production build can pre-render them.
 *   4. generateMetadata sets the <title> and description from the post.
 * EDGE CASES: unknown slug, slug with strange characters, post without tags.
 */
import { notFound } from "next/navigation";
import { formatDate, getPost, listPosts } from "../../../lib/posts";
import { renderMarkdown } from "../../../lib/markdown";
import { TagLinks } from "../../components";

// Tell Next.js which slugs exist so a production build can pre-render them (fast, cacheable pages).
export async function generateStaticParams() {
  return (await listPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params; // params is a Promise in recent Next.js versions
  const post = await getPost(slug);
  return post ? { title: post.title, description: post.summary } : { title: "Post not found" };
}

export default async function PostPage({ params }) {
  // STEP 1: read the slug from the URL. COMMON MISTAKE: forgetting to await params.
  const { slug } = await params;

  // STEP 2: load the post, or show the 404 page.
  const post = await getPost(slug);
  if (!post) notFound();

  // STEP 3: render the markdown body into React elements (safe by default, see lib/markdown.js).
  return (
    <article>
      <h1>{post.title}</h1>
      <p className="meta">
        {formatDate(post.date)} &middot; {post.readingMinutes} min read
      </p>
      <TagLinks tags={post.tags} />
      {renderMarkdown(post.body)}
    </article>
  );
}
