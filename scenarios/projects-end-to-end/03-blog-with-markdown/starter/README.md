# Your workspace

Build the app in your own folder or editor. Suggested order:

1. Create two or three posts in `content/posts/*.md` with front matter (`title`, `date`, `tags`, `summary`)
2. `lib/posts.js`: parse front matter, `listPosts()` (newest first), `getPost(slug)` with slug validation
3. The home page as a server component that lists the posts
4. `app/posts/[slug]/page.js`: dynamic route, `await params`, `notFound()` for unknown slugs
5. A markdown renderer that builds React elements (headings, lists, bold, italic, code, links, quotes)
6. `app/tags/[tag]/page.js`, tag links, reading time, `generateMetadata` for the page title
7. Safety and polish: block `javascript:` links, a `not-found.js` page, `generateStaticParams`

Time budget: 60 minutes. See `projects/03-blog-with-markdown/README.md` for the plan.
