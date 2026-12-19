# Blog with dynamic routes and markdown (Next.js + server components)

A complete reference solution. Posts are markdown files in `content/posts/` (front matter + body). No database, no external service.

```bash
npm install
npm run dev      # http://localhost:3000 (or the PORT you set)
```

To add a post, create `content/posts/my-new-post.md`. The file name is the URL slug.

## 60-minute interview plan
| Minutes | What to build | What to say out loud |
|---|---|---|
| 0 to 5 | Clarify: "where do posts live?", "do I need an editor UI?", "SEO?". Create the Next.js app and two sample posts. | "Posts are markdown files with front matter. A file name is a slug. No admin UI, git is the CMS." |
| 5 to 15 | `lib/posts.js`: parse front matter, `listPosts`, `getPost`. Home page that lists posts. | "The home page is a server component, so it reads files directly with no fetch and no spinner." |
| 15 to 25 | `app/posts/[slug]/page.js`: dynamic route, `notFound()`, `await params`. | "`[slug]` is a variable URL part. Unknown slug returns a real 404, not a blank page." |
| 25 to 40 | `lib/markdown.js`: headings, paragraphs, lists, code, bold, italic, links. | "I build React elements, not an HTML string, so a `<script>` in a post cannot run. In production I would use a library." |
| 40 to 50 | Tags: `app/tags/[tag]/page.js`, tag links, reading time, `generateMetadata`. | "A second dynamic route reusing the same list component. Metadata gives each post its own title." |
| 50 to 60 | Safety and trade-offs: slug allow-list, `generateStaticParams`, caching. | "Validate the slug so `../` cannot escape the folder. For many posts: static generation, a cache, search." |

## Files
- `content/posts/*.md` the blog posts (front matter + markdown)
- `lib/posts.js` read, parse and sort posts, tags, slug validation
- `lib/markdown.js` markdown to React elements
- `app/page.js` home page (server component)
- `app/posts/[slug]/page.js` post page (dynamic route, metadata, 404)
- `app/tags/[tag]/page.js` posts for one tag
- `app/components.js` shared post list and tag links
- `app/not-found.js` the 404 page
- `app/api/posts/route.js` and `app/api/posts/[slug]/route.js` JSON API for curl and tests
