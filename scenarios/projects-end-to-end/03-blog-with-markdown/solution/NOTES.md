# Reference solution notes

The complete project is in `projects/03-blog-with-markdown/`.

## Walkthrough
1. `content/posts/*.md`: the posts. Front matter plus a markdown body. The file name is the slug.
2. `lib/posts.js`: `parseFrontMatter`, `listPosts` (newest first, optional tag filter), `getPost` (slug allow-list, returns `null` when missing), `listTags`.
3. `lib/markdown.js`: a block pass (headings, lists, quotes, code fences, paragraphs) and an inline pass (`code`, bold, italic, links). It builds React elements, so text is escaped by React.
4. `app/page.js` and `app/tags/[tag]/page.js`: server components that list posts using the shared `PostList` in `app/components.js`.
5. `app/posts/[slug]/page.js`: awaits `params`, calls `notFound()`, exports `generateStaticParams` and `generateMetadata`.
6. `app/api/posts/...`: a JSON API, handy for curl and tests.

## Things to say out loud
- Why server components fit a content site.
- Why the slug is validated before it touches the file system.
- Why the renderer returns React elements and not an HTML string.
- What you would change for production: a markdown library with sanitising, static generation, a cache, search, a CMS.
