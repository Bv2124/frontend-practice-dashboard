# Blog with dynamic routes and markdown

Build a small blog end to end in **60 minutes**. Posts are markdown files, pages are rendered on the server.

## Requirements
1. Posts live in `content/posts/*.md`. Each file has **front matter** (title, date, tags, summary) and a markdown body. The file name is the **slug**.
2. A home page listing all posts, **newest first**, with date, reading time, summary and tags.
3. A **dynamic route** `/posts/[slug]` that renders the post. An unknown slug shows a real **404** page.
4. Render markdown: headings, paragraphs, lists, bold, italic, inline code, code blocks, links and block quotes.
5. A **tag page** `/tags/[tag]` listing the posts with that tag.
6. Each post sets its own page `<title>`.
7. Safe by default: a post containing `<script>` must not run, `javascript:` links are not allowed, and a slug like `../../package` must not read files outside the posts folder.
8. No database, no external service.

## Expected behaviour
| URL | Result |
|---|---|
| `/` | `200`, all posts, newest first |
| `/posts/understanding-closures` | `200`, rendered post, title in the tab |
| `/posts/does-not-exist` | `404` page |
| `/posts/..%2F..%2Fpackage` | `404`, no file is read |
| `/tags/react` | `200`, only posts tagged `react` |
| `/tags/nothing` | `200`, "No posts yet" |

## How to practise
- Try it in your own editor first, using the plan in `projects/03-blog-with-markdown/README.md` as a time budget (read only the timeline, not the code).
- Then use **Install & Run** on the *Try it* tab to run the reference solution, and compare.
